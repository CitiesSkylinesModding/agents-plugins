// The crash reports a run of the game leaves: which tell of a crash, and the line telling of one.

import { type FileHandle, open, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import type { Cursor } from './cursor';

/**
 * What the crash reports the run wrote since the cursor say.
 */
export interface ReportNews {
  /**
   * The line telling of the newest crash report not yet told, hang snapshots aside.
   */
  readonly crashLine: string | undefined;

  /**
   * The newest report read whole, crash or hang snapshot: the cursor moves past it.
   */
  readonly lastRead: Date | undefined;
}

/**
 * A Crashpad dump, or the folder Unity's own crash handler writes
 * for the crashes Crashpad lets through, an abort among them.
 */
type CrashReport = CrashpadReport | UnityCrash;

interface CrashpadReport {
  readonly kind: 'crashpad';
  readonly path: string;

  /**
   * What the dump says of the crash.
   */
  readonly dump: DumpFacts;
}

interface UnityCrash {
  readonly kind: 'unity';
  readonly path: string;

  /**
   * Whether the folder holds its copy of `Player.log`, the last thing the handler writes.
   */
  readonly hasLog: boolean;
}

type DatedReport = CrashReport & { readonly time: Date };

interface DumpFacts {
  readonly code: number;

  /**
   * The file name of the module the faulting address falls in,
   * undefined where it falls in none, as in code the JIT compiled.
   */
  readonly module: string | undefined;
}

/**
 * The names of the exception codes a crash of the game is likely to carry, by their hex.
 */
const EXCEPTION_NAMES = new Map([
  ['c0000005', `access violation`],
  ['c00000fd', `stack overflow`],
  ['40000015', `abort`],
  ['c0000374', `heap corruption`],
  ['c0000409', `fail-fast`],
  ['c000001d', `illegal instruction`],
  ['e06d7363', `C++ exception`]
]);

/**
 * The exception code Crashpad's `DumpWithoutCrash` gives a dump of a process it leaves running.
 * The game calls it from the hang watchdog of
 * [symbol: Backtrace.Unity.Runtime.Native.Windows.NativeClient] alone,
 * so the code marks a hang snapshot.
 * The dump's `error.type` annotation does not:
 * Backtrace 3.8.3 leaves it at `Hang` after the first snapshot,
 * so a later crash of the run carries it too.
 * The watchdog is a managed thread:
 * a debugger hold freezes it with the rest and writes none,
 * while a stall of the main thread alone writes one, a `Thread.Sleep` evaluated on it among them.
 */
const SIMULATED_EXCEPTION_CODE = 0x5_17_a7_ed;

/**
 * `MDMP`, read as the little-endian number a minidump opens with.
 */
const MINIDUMP_SIGNATURE = 0x50_4d_44_4d;

const MODULE_LIST_STREAM_TYPE = 4;
const EXCEPTION_STREAM_TYPE = 6;

/**
 * The minidump layout a crash is read through, in bytes, addresses 64-bit and the rest 32-bit.
 * The header holds the stream count and the directory's offset;
 * each directory entry holds a stream's type, size and offset;
 * the exception record opens on a thread id and an alignment word;
 * a module entry opens on its base address, then its size, and names its file at an offset.
 */
const HEADER_SIZE = 16;
const STREAM_COUNT_AT = 8;
const DIRECTORY_AT = 12;
const ENTRY_SIZE = 12;
const ENTRY_OFFSET_AT = 8;
const EXCEPTION_CODE_AT = 8;
const EXCEPTION_ADDRESS_AT = 24;
const EXCEPTION_RECORD_SIZE = 32;
const MODULE_SIZE = 108;
const MODULE_SIZE_AT = 8;
const MODULE_NAME_AT = 20;
const WORD_SIZE = 4;

const HEX_RADIX = 16;

const CODE_HEX_DIGITS = 8;

/**
 * The folder Crashpad writes its reports to, under the user data.
 */
export function crashReportsPath(userDataPath: string): string {
  return path.join(userDataPath, '.cache', 'backtrace', 'crashpad', 'reports');
}

/**
 * The folder Unity's crash handler writes to, `%TEMP%\<company>\<product>\Crashes`.
 * TEMP sits at its default, in the profile holding the user data in `AppData\LocalLow`.
 */
function unityCrashesPath(userDataPath: string): string {
  const companyPath = path.dirname(userDataPath);
  const appDataPath = path.dirname(path.dirname(companyPath));

  return path.join(
    appDataPath,
    'Local',
    'Temp',
    path.basename(companyPath),
    path.basename(userDataPath),
    'Crashes'
  );
}

export interface ReportRequest {
  readonly userDataPath: string;
  readonly runStart: Date;
  readonly cursor: Cursor;
  readonly isRunning: boolean;
}

/**
 * Sorts the reports this run wrote past the cursor into crashes and hang snapshots,
 * the hint telling only of crashes (ADR 0016).
 * Crashpad's MinidumpFileWriter writes a dump's signature last,
 * so a dump being written reads as none:
 * its finished time brings it back to a later hint, and one a kill cut short stays untold.
 * Unity's handler writes its folder's `Player.log` copy last,
 * so a folder without one stays unread while the game runs,
 * and counts as a crash once the game is gone.
 */
export async function readNewReports({
  userDataPath,
  runStart,
  cursor,
  isRunning
}: ReportRequest): Promise<ReportNews> {
  const after = Math.max(runStart.getTime(), cursor.lastReport ? Date.parse(cursor.lastReport) : 0);
  const [dumps, folders] = await Promise.all([
    listEntries(crashReportsPath(userDataPath)),
    listEntries(unityCrashesPath(userDataPath))
  ]);

  const reports = await Promise.all([
    ...dumps.map(dumpPath => readCrashpadReport(dumpPath, after)),
    ...folders.map(folderPath => readUnityCrash(folderPath, after, isRunning))
  ]);

  const read = reports.filter(report => report != undefined);

  const crashes = read.filter(
    report => report.kind == 'unity' || report.dump.code != SIMULATED_EXCEPTION_CODE
  );

  const newCrash = newest(crashes);

  return {
    crashLine: newCrash && describeCrash(newCrash),
    lastRead: newest(read)?.time
  };
}

async function listEntries(folderPath: string): Promise<readonly string[]> {
  const names = await readdir(folderPath).catch((): string[] => []);

  return names.map(name => path.join(folderPath, name));
}

/**
 * When an entry last changed, undefined where that is no later than `after`.
 */
async function readNewTime(entryPath: string, after: number): Promise<Date | undefined> {
  // Crashpad prunes its reports on its own.
  const time = await stat(entryPath)
    .then(({ mtime }) => mtime.getTime())
    .catch(() => 0);

  return time > after ? new Date(time) : undefined;
}

async function readCrashpadReport(
  dumpPath: string,
  after: number
): Promise<DatedReport | undefined> {
  const time = await readNewTime(dumpPath, after);

  if (!time) {
    return undefined;
  }

  // On Windows, Crashpad may also hold a report it is writing against reads.
  const dump = await readDump(dumpPath).catch((): undefined => undefined);

  return dump && { kind: 'crashpad', time, path: dumpPath, dump };
}

async function readUnityCrash(
  folderPath: string,
  after: number,
  isRunning: boolean
): Promise<DatedReport | undefined> {
  const time = await readNewTime(folderPath, after);

  if (!time) {
    return undefined;
  }

  const hasLog = await stat(path.join(folderPath, 'Player.log'))
    .then(() => true)
    .catch(() => false);

  return hasLog || !isRunning ? { kind: 'unity', time, path: folderPath, hasLog } : undefined;
}

/**
 * What a minidump says of its exception, throwing where it is no whole minidump.
 * Both streams this reads sit near the head of a Crashpad dump, a few kilobytes of it.
 */
async function readDump(filePath: string): Promise<DumpFacts> {
  const file = await open(filePath, 'r');

  try {
    const streams = await readDirectory(file);
    const recordAt = streams.get(EXCEPTION_STREAM_TYPE);
    const listAt = streams.get(MODULE_LIST_STREAM_TYPE);

    if (recordAt == undefined) {
      throw new Error(`The dump holds no exception.`);
    }

    const record = await readAt(file, recordAt, EXCEPTION_RECORD_SIZE);
    const address = record.readBigUInt64LE(EXCEPTION_ADDRESS_AT);

    return {
      code: record.readUInt32LE(EXCEPTION_CODE_AT),
      module: listAt == undefined ? undefined : await findModule(file, listAt, address)
    };
  } finally {
    await file.close();
  }
}

/**
 * Each stream's offset, by its type.
 */
async function readDirectory(file: FileHandle): Promise<ReadonlyMap<number, number>> {
  const header = await readAt(file, 0, HEADER_SIZE);

  if (header.readUInt32LE(0) != MINIDUMP_SIGNATURE) {
    throw new Error(`The file is no minidump.`);
  }

  const count = header.readUInt32LE(STREAM_COUNT_AT);
  const directory = await readAt(file, header.readUInt32LE(DIRECTORY_AT), count * ENTRY_SIZE);

  return new Map(
    Array.from({ length: count }, (_, i) => [
      directory.readUInt32LE(i * ENTRY_SIZE),
      directory.readUInt32LE(i * ENTRY_SIZE + ENTRY_OFFSET_AT)
    ])
  );
}

/**
 * The file name of the module holding `address`, undefined where none does.
 * The dump names it by its Windows path, whatever the platform reading it.
 */
async function findModule(
  file: FileHandle,
  listAt: number,
  address: bigint
): Promise<string | undefined> {
  const countWord = await readAt(file, listAt, WORD_SIZE);
  const count = countWord.readUInt32LE(0);
  const list = await readAt(file, listAt + WORD_SIZE, count * MODULE_SIZE);

  for (let i = 0; i < count; i++) {
    const entry = i * MODULE_SIZE;
    const base = list.readBigUInt64LE(entry);
    const size = BigInt(list.readUInt32LE(entry + MODULE_SIZE_AT));

    if (address >= base && address < base + size) {
      const name = await readString(file, list.readUInt32LE(entry + MODULE_NAME_AT));

      return path.win32.basename(name);
    }
  }

  return undefined;
}

/**
 * A minidump string: its byte length, then UTF-16.
 */
async function readString(file: FileHandle, at: number): Promise<string> {
  const lengthWord = await readAt(file, at, WORD_SIZE);
  const text = await readAt(file, at + WORD_SIZE, lengthWord.readUInt32LE(0));

  return text.toString('utf16le');
}

/**
 * `length` bytes from `position`, throwing where the file ends first.
 */
async function readAt(file: FileHandle, position: number, length: number): Promise<Buffer> {
  const { bytesRead, buffer } = await file.read(Buffer.alloc(length), 0, length, position);

  if (bytesRead < length) {
    throw new RangeError(`The file ends before byte ${position + length}.`);
  }

  return buffer;
}

/**
 * The line telling of a crash, naming what its dump gives.
 */
function describeCrash(report: CrashReport): string {
  if (report.kind == 'unity') {
    return report.hasLog
      ? `A new crash report appeared: ${report.path}; its Player.log ends on the crash.`
      : `A new crash report appeared: ${report.path}.`;
  }

  const { path: reportPath, dump } = report;

  const hex = dump.code.toString(HEX_RADIX).padStart(CODE_HEX_DIGITS, '0');
  const name = EXCEPTION_NAMES.get(hex) ?? `exception 0x${hex}`;
  const where = dump.module == undefined ? '' : ` in ${dump.module}`;

  return `A new crash report appeared: ${name}${where}, ${reportPath}.`;
}

function newest(reports: readonly DatedReport[]): DatedReport | undefined {
  return reports.length ? reports.reduce((a, b) => (b.time > a.time ? b : a)) : undefined;
}
