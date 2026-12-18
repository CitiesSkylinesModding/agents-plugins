# Changelog

## [1.5.3](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.5.2...cs2-modding-v1.5.3) (2026-12-11)


### Bug Fixes

* **cs2-modding:** pass the tested mod to the game, so a run leaves out other mods' scenarios ([f9fd3b6](https://github.com/CitiesSkylinesModding/agents-plugins/commit/f9fd3b6d55a2ff5c8312f31f4b81436f5e95e02d))

## [1.5.2](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.5.1...cs2-modding-v1.5.2) (2026-11-30)


### Bug Fixes

* **cs2-modding:** keep a forced stop from leaving the user's settings files cut short ([b7d7812](https://github.com/CitiesSkylinesModding/agents-plugins/commit/b7d7812596771d0b7e127ae88c271d97bae9cb27)), closes [#152](https://github.com/CitiesSkylinesModding/agents-plugins/issues/152)
* **cs2-modding:** let restart return mid-boot for a debugger, and give slow boots 20 minutes ([992b863](https://github.com/CitiesSkylinesModding/agents-plugins/commit/992b863a25fba0d61ac6df97a433ed741c5cbc00)), closes [#153](https://github.com/CitiesSkylinesModding/agents-plugins/issues/153) [#180](https://github.com/CitiesSkylinesModding/agents-plugins/issues/180)
* **cs2-modding:** make restart tell where a mod's UI loaded from, and stop calling a skipped mod loaded ([a866acb](https://github.com/CitiesSkylinesModding/agents-plugins/commit/a866acb771f842dc08b6d306207c7ee75413c772)), closes [#149](https://github.com/CitiesSkylinesModding/agents-plugins/issues/149) [#150](https://github.com/CitiesSkylinesModding/agents-plugins/issues/150)
* **cs2-modding:** stop waking agents for hang snapshots and a closed game, and name a crash's fault ([39dd21c](https://github.com/CitiesSkylinesModding/agents-plugins/commit/39dd21c9898043547efac2015cb6ac39ecbc8153))

## [1.5.1](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.5.0...cs2-modding-v1.5.1) (2026-11-14)


### Bug Fixes

* correct skill claims that game 1.6.4f1 and the servers contradict ([#27](https://github.com/CitiesSkylinesModding/agents-plugins/issues/27)) ([2ec500c](https://github.com/CitiesSkylinesModding/agents-plugins/commit/2ec500c3fde715d4d1fa979cb19aa9f286aa716a))
* **cs2-modding:** post nothing when a closed issue already judged the trap ([58a92b6](https://github.com/CitiesSkylinesModding/agents-plugins/commit/58a92b649da7ccfbf6768ceb4a8eacbf2d672eeb))
* **cs2-modding:** report one trap per issue, and only the traps that cost real work ([fad68e2](https://github.com/CitiesSkylinesModding/agents-plugins/commit/fad68e2d2203fc3ab1c535cedf088a80504aa4db))
* **cs2-modding:** warn of five UI traps that fail without a word in any log ([e3aecd7](https://github.com/CitiesSkylinesModding/agents-plugins/commit/e3aecd74c72ef70ab5431b2f6a562e4952c88c6a)), closes [#28](https://github.com/CitiesSkylinesModding/agents-plugins/issues/28)

## [1.5.0](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.4.0...cs2-modding-v1.5.0) (2026-11-11)


### Features

* **cs2-modding:** drop the reference files, so a game update costs one trap-check run ([6765799](https://github.com/CitiesSkylinesModding/agents-plugins/commit/6765799273e0ec303829c0f5cc4350688fec2ea0))
* **cs2-modding:** keep only the traps an agent cannot guess, and let it report the ones it meets ([e63398d](https://github.com/CitiesSkylinesModding/agents-plugins/commit/e63398d3c23039fbc0ec5b8cd2961edad92a27a8))

## [1.4.0](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.3.1...cs2-modding-v1.4.0) (2026-11-11)


### Features

* **cs2-modding:** carry the references onto game 1.6.4f1 ([d5e66a3](https://github.com/CitiesSkylinesModding/agents-plugins/commit/d5e66a34e5eff94d81fb957c6dcb587a99f23344))

## [1.3.1](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.3.0...cs2-modding-v1.3.1) (2026-11-03)


### Bug Fixes

* **cs2-modding:** report a mod's load as Modding.log logs it, and point the hint at the right log ([0da4be6](https://github.com/CitiesSkylinesModding/agents-plugins/commit/0da4be68510ea50849be2ebf52ee818d2d3655bf))

## [1.3.0](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.2.2...cs2-modding-v1.3.0) (2026-11-03)


### Features

* **cs2-modding:** let an agent restart, stop and await the game through an MCP server ([d96b46a](https://github.com/CitiesSkylinesModding/agents-plugins/commit/d96b46aaab2318c87b8d06d300b06c5ff05f1335))
* **cs2-modding:** let an agent run a mod's in-game scenarios and learn how they went ([45863ba](https://github.com/CitiesSkylinesModding/agents-plugins/commit/45863ba7088fe85c97823b70a1286a0e4213cb58))
* **cs2-modding:** ship the cs2-dev server to every install, on both harnesses ([3e001ec](https://github.com/CitiesSkylinesModding/agents-plugins/commit/3e001eceb825ea50ea5d3c5090817823d3983d81))
* **cs2-modding:** teach an agent to read a crash dump and tell a crash from a hang snapshot ([17b13a8](https://github.com/CitiesSkylinesModding/agents-plugins/commit/17b13a8aa4928bbc9c7ec12d739e2d3fbb28e918))
* **cs2-modding:** teach the cycle around the game and its in-game test framework ([c2954dd](https://github.com/CitiesSkylinesModding/agents-plugins/commit/c2954dd4ae82c627d0973cabfd46e2a9594acd19))
* **cs2-modding:** tell the agent about the game's errors as they happen ([ef93871](https://github.com/CitiesSkylinesModding/agents-plugins/commit/ef93871baa72aac485205ded4dcf13e53b097ea9))


### Bug Fixes

* **cs2-modding:** launch through Explorer on Windows so Steam stops inheriting the agent's environment ([a9977fb](https://github.com/CitiesSkylinesModding/agents-plugins/commit/a9977fb3a3e6be96da624f910a7f814b5545551e))
* **cs2-modding:** say that wait_load reports the old load from a city ([7121ad6](https://github.com/CitiesSkylinesModding/agents-plugins/commit/7121ad66a435b2bad6d1f618525516b69f561a05))

## [1.2.2](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.2.1...cs2-modding-v1.2.2) (2026-10-29)


### Bug Fixes

* **cs2-modding:** eight decompile-verified corrections (game 1.6.2f1) ([#20](https://github.com/CitiesSkylinesModding/agents-plugins/issues/20)) ([153cd94](https://github.com/CitiesSkylinesModding/agents-plugins/commit/153cd94f972253ac16a6ad6a1f11d3e335d76c1b))

## [1.2.1](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.2.0...cs2-modding-v1.2.1) (2026-10-26)


### Bug Fixes

* **cs2-modding:** keep the game's mscorlib on Linux, so a mod using spans or tuple deconstruction builds ([77105d0](https://github.com/CitiesSkylinesModding/agents-plugins/commit/77105d01d6d59da47892bd17b1da0a585c65f140))

## [1.2.0](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.1.0...cs2-modding-v1.2.0) (2026-09-19)


### Features

* **cs2-modding:** carry the references onto game 1.6.2f1 ([5937dea](https://github.com/CitiesSkylinesModding/agents-plugins/commit/5937dea49f599109f8ada08099913e3e170c2f86))
* **cs2-modding:** keep the decompile in git so every game update can be diffed ([99db14e](https://github.com/CitiesSkylinesModding/agents-plugins/commit/99db14ec2f6c85eb5ddc06e7ff9dd4b98cfd3080))


### Bug Fixes

* **cs2-modding:** confirm publishing from Linux, whose sign-in needs no CSII_PDXCACHEPATH ([56ad09f](https://github.com/CitiesSkylinesModding/agents-plugins/commit/56ad09f5636ac8613a7f07a4c12cee099c6140f3))

## [1.1.0](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v1.0.0...cs2-modding-v1.1.0) (2026-09-10)


### Features

* **cs2-modding:** ship the map-editor toolbar reference and widen the enableable-overload trap ([e416eb7](https://github.com/CitiesSkylinesModding/agents-plugins/commit/e416eb767f0065612bc875d86080586c03b263c7))
* **cs2-modding:** teach mod development on Linux, where the game runs under Proton ([ea9af15](https://github.com/CitiesSkylinesModding/agents-plugins/commit/ea9af15765676f6b7c87ee728cb95ed63d316db0))

## [1.0.0](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v0.3.0...cs2-modding-v1.0.0) (2026-08-30)


### Features

* **cs2-modding:** complete the plugin — the four skill maps, resolving bridges, and the README ([cfaeb90](https://github.com/CitiesSkylinesModding/agents-plugins/commit/cfaeb90c09a14f729ef685fc0343653e09fa6c85))
* **cs2-modding:** teach the job-scheduler model in performance-and-memory ([df0a0d6](https://github.com/CitiesSkylinesModding/agents-plugins/commit/df0a0d690804c53a57ff54823453fd7f8033fc84))


### Bug Fixes

* **cs2-modding:** conform the technique references to their shape and correct what anchoring exposed ([9ed82cf](https://github.com/CitiesSkylinesModding/agents-plugins/commit/9ed82cf98524180fa722535d18d8a8ab9453d26b))
* **cs2-modding:** correct the technique references against the corpus's inspection entry ([c18085e](https://github.com/CitiesSkylinesModding/agents-plugins/commit/c18085ed6428cf178c5a82ab9075585c5aa1f2ad))
* **cs2-modding:** correct the technique references against Unity's package documentation ([822dbd8](https://github.com/CitiesSkylinesModding/agents-plugins/commit/822dbd8bce9b3ec586d44e7750fc4cec78fe1b05))
* **cs2-modding:** drop the unverified refusal from the boxed-read sentence ([3aee9eb](https://github.com/CitiesSkylinesModding/agents-plugins/commit/3aee9eb62ef841f13b192a128f8f4ad261537db8))
* **cs2-modding:** unwrap the mechanics listings so indent carries structure again ([c3ae9a3](https://github.com/CitiesSkylinesModding/agents-plugins/commit/c3ae9a3e3929d7d45ad48f95b8a734bb2bd30a48))

## [0.3.0](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v0.2.0...cs2-modding-v0.3.0) (2026-08-24)


### Features

* **cs2-modding:** add the binding-layer reference for the UI skill ([480866a](https://github.com/CitiesSkylinesModding/agents-plugins/commit/480866a8c47064b648f959bc8fb475f8cf233682))
* **cs2-modding:** add the city-state-and-progression mechanics reference ([7d872ec](https://github.com/CitiesSkylinesModding/agents-plugins/commit/7d872ec9e5457707fe7af5ef8717034b591914b8))
* **cs2-modding:** add the frontend-and-injection reference for the UI skill ([714f293](https://github.com/CitiesSkylinesModding/agents-plugins/commit/714f29390a6ea3a0015cdc8f9001725afc36e65b))
* **cs2-modding:** add the simulation-time-and-units mechanics reference ([e23281d](https://github.com/CitiesSkylinesModding/agents-plugins/commit/e23281d3dc9089ae9b99d9ba64edce78d1f58bec))
* **cs2-modding:** add the ui-build-and-devloop reference for the UI skill ([39d58da](https://github.com/CitiesSkylinesModding/agents-plugins/commit/39d58dae5a89ea90056b3c1161621bd397435617))

## [0.2.0](https://github.com/CitiesSkylinesModding/agents-plugins/compare/cs2-modding-v0.1.0...cs2-modding-v0.2.0) (2026-08-18)


### Features

* **cs2-modding:** add the environment-and-pollution mechanics reference ([7a8cba0](https://github.com/CitiesSkylinesModding/agents-plugins/commit/7a8cba0c704b9450104cccea31546ae5b84d488d))
* **cs2-modding:** add the transportation-and-vehicles mechanics reference ([8c84d45](https://github.com/CitiesSkylinesModding/agents-plugins/commit/8c84d457c5fe5f9e414440fb3d04d171fe3277f0))

## 0.1.0 (2026-08-14)


### Features

* **cs2-modding:** add the corpus's frontend-first source and what it demonstrates ([b129ec5](https://github.com/CitiesSkylinesModding/agents-plugins/commit/b129ec59c5349d7827bb164d7acde0de4b8258da))
* **cs2-modding:** add the corpus's inspection source and what it demonstrates ([4a75241](https://github.com/CitiesSkylinesModding/agents-plugins/commit/4a75241044cc788aacb34a5973977008466476b7))
* **cs2-modding:** provision a readable copy of the game's UI bundle, and correct what the frontend actually does ([cd421c6](https://github.com/CitiesSkylinesModding/agents-plugins/commit/cd421c61647fef99d1d23d3cfb13d177b9485d30))
* **cs2-modding:** provision the local sources the plugin's knowledge leans on ([5aa9b9b](https://github.com/CitiesSkylinesModding/agents-plugins/commit/5aa9b9bea672d50d26f6d1ea652ceeb676ec11b3))
* **cs2-modding:** ship a trunk entry point for the skill ([7bc8d7f](https://github.com/CitiesSkylinesModding/agents-plugins/commit/7bc8d7f732e24df7dbdbc89b8c791ddc1226b750))
* **cs2-modding:** ship the citizens-and-households mechanics reference ([04ec450](https://github.com/CitiesSkylinesModding/agents-plugins/commit/04ec450c2d9946badcf251c308e36179564cf727))
* **cs2-modding:** ship the city-services-and-coverage mechanics reference ([747de95](https://github.com/CitiesSkylinesModding/agents-plugins/commit/747de959b1ee87a2ed9ce2c9fbf7ca1954a90f77))
* **cs2-modding:** ship the debug-menu technique reference ([947a3ca](https://github.com/CitiesSkylinesModding/agents-plugins/commit/947a3ca411f68d4b9dd88beb96b23c17d67729b7))
* **cs2-modding:** ship the economy-and-companies mechanics reference ([2c473d8](https://github.com/CitiesSkylinesModding/agents-plugins/commit/2c473d833d89e624c5eaabd56cfd95009a1beb45))
* **cs2-modding:** ship the roads-and-traffic mechanics reference ([86d4a1c](https://github.com/CitiesSkylinesModding/agents-plugins/commit/86d4a1c0f813eea77f1c5808cc09c3eb66d1746e))
* **cs2-modding:** ship the utilities-and-flow-networks mechanics reference ([e13b254](https://github.com/CitiesSkylinesModding/agents-plugins/commit/e13b254afb7162d1be5b90976ba0634152d92cf1))
* **cs2-modding:** ship the zoning-buildings-and-land-value mechanics reference ([fb7a22f](https://github.com/CitiesSkylinesModding/agents-plugins/commit/fb7a22fc73169762059aa4c3c9645bf7bda9ce9e))
* **cs2-modding:** teach a mod to make its data survive a save ([1f80d64](https://github.com/CitiesSkylinesModding/agents-plugins/commit/1f80d64d9cb2794546efc85013ea0a7ef7ca443b))
* **cs2-modding:** teach a mod what its memory and scheduling actually cost ([93c3d56](https://github.com/CitiesSkylinesModding/agents-plugins/commit/93c3d56f112d6c0654abda518396516e6c076b07))
* **cs2-modding:** teach an agent to find out why a mod is not working ([bb3ec03](https://github.com/CitiesSkylinesModding/agents-plugins/commit/bb3ec03b83593f9ddd69506455708992a9bd94b3))
* **cs2-modding:** teach an agent to make a mod work beside other mods ([ebc1664](https://github.com/CitiesSkylinesModding/agents-plugins/commit/ebc166494fbe9f37b2f3d8b9fc4cde4053723172))
* **cs2-modding:** teach an agent to navigate the decompiled game ([6ccf9b6](https://github.com/CitiesSkylinesModding/agents-plugins/commit/6ccf9b67bfb6e280de38783623d3df115377970b))
* **cs2-modding:** teach an agent when not to patch, and how to patch so other mods survive it ([dd63611](https://github.com/CitiesSkylinesModding/agents-plugins/commit/dd63611aabc3b24af1d0661f0c5903180c039f8f))
* **cs2-modding:** teach the definition a tool emits, and the window to rewrite it ([508a551](https://github.com/CitiesSkylinesModding/agents-plugins/commit/508a55178f4a07d15fd2e74eb612aa7f2ccdc6e0))
* **cs2-modding:** teach the ECS this game actually writes ([0b7e76f](https://github.com/CitiesSkylinesModding/agents-plugins/commit/0b7e76ff079fb97a29da1a8f6c7086d9ad979274))
* **cs2-modding:** teach the mod lifecycle, loading and system ordering ([d28da5d](https://github.com/CitiesSkylinesModding/agents-plugins/commit/d28da5d0567adb7c42a7e87cb4d5f9e895718750))
* **cs2-modding:** teach the official toolchain, from project creation to publishing ([bf84b20](https://github.com/CitiesSkylinesModding/agents-plugins/commit/bf84b2095c62d01b3f45153c59b072d35ec958d7))
* **cs2-modding:** teach the options page a mod adds, and the two things called a binding conflict ([b93e1d3](https://github.com/CitiesSkylinesModding/agents-plugins/commit/b93e1d32d15b14e5dd5ed0b3f10c11a41f57a9fa))
* **cs2-modding:** teach the strings a mod ships, and the key namespaces the game already uses ([dc6797c](https://github.com/CitiesSkylinesModding/agents-plugins/commit/dc6797c249e7f6bb83a53f0877044924882325f4))
* **cs2-modding:** teach the three things the word prefab names ([6729bef](https://github.com/CitiesSkylinesModding/agents-plugins/commit/6729bef6e6e5883adbab314a8c44b73745de73bc))
* **cs2-modding:** teach the tool a mod writes, and where the vanilla masks stop ([8a89cd4](https://github.com/CitiesSkylinesModding/agents-plugins/commit/8a89cd4e6f5ae0dfbd2bc1b6b07f9de919925c71))
* **scripts:** check the cs2-modding plugin's prose against its shipped-content rules ([b4f1a81](https://github.com/CitiesSkylinesModding/agents-plugins/commit/b4f1a81f0e63e78dacc858fb9774c727f918f036))


### Bug Fixes

* **cs2-modding:** correct a barrier's playback point and a wrapper count ([dc1eaa6](https://github.com/CitiesSkylinesModding/agents-plugins/commit/dc1eaa65292bbfd3beb193d3fce86042cd8ab542))
* **cs2-modding:** correct five claims the decompile contradicts ([158a0b8](https://github.com/CitiesSkylinesModding/agents-plugins/commit/158a0b85498af05b4ca8f57c5029871f01804951))
* **cs2-modding:** correct three shipped references the roads pass contradicted ([2a7717b](https://github.com/CitiesSkylinesModding/agents-plugins/commit/2a7717b788e95943a8828e5ebf5269ecbac4c9ee))
* **cs2-modding:** correct what a leak callstack shows, and settle the job-body free ([291b0a7](https://github.com/CitiesSkylinesModding/agents-plugins/commit/291b0a71d368d40be7738327ae66edfa7f81f2a8))
* **cs2-modding:** correct what a resource host's watch flag actually does ([9b6a01c](https://github.com/CitiesSkylinesModding/agents-plugins/commit/9b6a01c2cf9b3d755dda156b16ac05f29075f7d2))
* **cs2-modding:** correct what enabling a mod mid-session actually does ([a2ab843](https://github.com/CitiesSkylinesModding/agents-plugins/commit/a2ab8436fd72013c2faa7be2baa1537ab3a54816))
* **cs2-modding:** correct what the resolved references got wrong, and give every topic a folder ([b8c0328](https://github.com/CitiesSkylinesModding/agents-plugins/commit/b8c032846f9d6e0c7657235f76f38bf2c1019976))
* **cs2-modding:** let the content lint tell a mod name from a word its subject owns ([ea81ab0](https://github.com/CitiesSkylinesModding/agents-plugins/commit/ea81ab0f62c1021c640cb63ebb473673db03af62))
* **cs2-modding:** re-sweep four resolved references against the new sources ([def2167](https://github.com/CitiesSkylinesModding/agents-plugins/commit/def2167d5a120e15d55ae691b1493e6095495a1b))
* **cs2-modding:** remove a VOLATILE marker ([cba2e33](https://github.com/CitiesSkylinesModding/agents-plugins/commit/cba2e33423dee6f42cf56053981c07b824fce2af))
* **cs2-modding:** say what Burst actually compiles, not what the assembly marks ([c8e3425](https://github.com/CitiesSkylinesModding/agents-plugins/commit/c8e3425f53ec033f8cd8b504d35a50f1c9f2bdbc))
* **cs2-modding:** state plainly that a patch on a Burst job's Execute never runs ([4bccda8](https://github.com/CitiesSkylinesModding/agents-plugins/commit/4bccda84df0945bd267c55dce572646728776dfd))
* **cs2-modding:** stop teaching the definition sweep as same-frame, and name the system that tags an error ([92c647b](https://github.com/CitiesSkylinesModding/agents-plugins/commit/92c647b5d3725247be71f2127403232357d696e6))
* **cs2-modding:** stop teaching the prefab-update phase as gated on pending work ([c60b51c](https://github.com/CitiesSkylinesModding/agents-plugins/commit/c60b51c80ce3a2a7d08da0c71d63a5a007a40765))
* **cs2-modding:** strip the mod catalog of everything only a maintainer needs ([7273f6c](https://github.com/CitiesSkylinesModding/agents-plugins/commit/7273f6cf7d976ba2e4fd2cd2c2bdbcb02d11c87b))
* **cs2-modding:** unpin the language version and rule out file-scoped namespaces ([4da2799](https://github.com/CitiesSkylinesModding/agents-plugins/commit/4da27992979fff5d236418d8e1cc638516eca1f3))
* **scripts:** fail a disclosed reference file that nothing links to ([f754712](https://github.com/CitiesSkylinesModding/agents-plugins/commit/f7547129021b1a3d4575b993eb3513119358a433))
