# Dependency Graph

## Module-level view

```mermaid
graph TD
    Core["Core<br/>(Charter, Constitution, Data Model)"] --> Architecture
    Architecture["Architecture<br/>(System, DOSA, IIF OS, Blueprint)"] --> Engines
    Architecture --> Runtime
    Architecture --> Operations
    Core --> Methodology["Documentary Methodology"]
    Methodology --> Engines["Intelligence Engines (29)"]
    Schemas["Schemas & Specifications"] --> Engines
    Schemas --> Runtime["Runtime & Agents"]
    Engines --> Operations["Operations & Governance"]
    Runtime --> Operations
    Operations --> Appendix["Appendix"]
```

Each module below also has its own internal reading-order graph.


## Core

```mermaid
graph LR
    D000["000 Project Charter"]
    D001["001 System Constitution"]
    D002["002 Data Model"]
    D000 --> D001
    D001 --> D002
```

## Architecture

```mermaid
graph LR
    D003["003 iDurazi Intelligence Framewo"]
    D005["005 Intelligence Model Specifica"]
    D033["033 Documentary Operating System"]
    D300["300 iDurazi Intelligence Framewo"]
    D399["399 iDurazi Intelligence Framewo"]
    D000 --> D003
    D001 --> D003
    D002 --> D003
    D000 --> D005
    D001 --> D005
    D002 --> D005
    D003 --> D005
    D000 --> D033
    D001 --> D033
    D002 --> D033
    D005 --> D033
    D000 --> D300
    D001 --> D300
    D002 --> D300
    D033 --> D300
    D000 --> D399
    D001 --> D399
    D002 --> D399
    D300 --> D399
```

## Intelligence Engines

```mermaid
graph LR
    D006["006 Decision Engine Specificatio"]
    D007["007 Interview Analysis Engine (I"]
    D008["008 Ingestion Engine"]
    D009["009 Knowledge Extraction Engine "]
    D010["010 Relationship Engine (RE)"]
    D011["011 Verification Engine (VE)"]
    D012["012 Story Intelligence Engine (S"]
    D013["013 Opportunity Intelligence Eng"]
    D014["014 Editorial Intelligence Engin"]
    D015["015 Visual Intelligence Engine ("]
    D016["016 Editing Intelligence Engine "]
    D017["017 Audio Intelligence Engine (A"]
    D019["019 Graphics Intelligence Engine"]
    D020["020 Graphic Component Framework "]
    D021["021 Lower Third Intelligence Eng"]
    D022["022 Quote Card Intelligence Engi"]
    D023["023 Archive Card Intelligence En"]
    D024["024 Location Card Intelligence E"]
    D025["025 Timeline Graphics Intelligen"]
    D026["026 Research Intelligence Engine"]
    D027["027 Content Intelligence Engine "]
    D028["028 Knowledge Asset Management E"]
    D029["029 Publishing Intelligence Engi"]
    D030["030 Community Intelligence Engin"]
    D031["031 Analytics Intelligence Engin"]
    D032["032 Feedback Intelligence Engine"]
    D000 --> D006
    D001 --> D006
    D002 --> D006
    D003 --> D006
    D000 --> D007
    D001 --> D007
    D002 --> D007
    D003 --> D007
    D006 --> D007
    D000 --> D008
    D001 --> D008
    D002 --> D008
    D003 --> D008
    D007 --> D008
    D000 --> D009
    D001 --> D009
    D002 --> D009
    D003 --> D009
    D008 --> D009
    D000 --> D010
    D001 --> D010
    D002 --> D010
    D003 --> D010
    D009 --> D010
    D000 --> D011
    D001 --> D011
    D002 --> D011
    D003 --> D011
    D010 --> D011
    D000 --> D012
    D001 --> D012
    D002 --> D012
    D003 --> D012
    D011 --> D012
    D000 --> D013
    D001 --> D013
    D002 --> D013
    D003 --> D013
    D012 --> D013
    D000 --> D014
    D001 --> D014
    D002 --> D014
    D003 --> D014
    D013 --> D014
    D000 --> D015
    D001 --> D015
    D002 --> D015
    D003 --> D015
    D014 --> D015
    D000 --> D016
    D001 --> D016
    D002 --> D016
    D003 --> D016
    D015 --> D016
    D000 --> D017
    D001 --> D017
    D002 --> D017
    D003 --> D017
    D016 --> D017
    D000 --> D019
    D001 --> D019
    D002 --> D019
    D003 --> D019
    D017 --> D019
    D000 --> D020
    D001 --> D020
    D002 --> D020
    D003 --> D020
    D019 --> D020
    D000 --> D021
    D001 --> D021
    D002 --> D021
    D003 --> D021
    D020 --> D021
    D000 --> D022
    D001 --> D022
    D002 --> D022
    D003 --> D022
    D021 --> D022
    D000 --> D023
    D001 --> D023
    D002 --> D023
    D003 --> D023
    D022 --> D023
    D000 --> D024
    D001 --> D024
    D002 --> D024
    D003 --> D024
    D023 --> D024
    D000 --> D025
    D001 --> D025
    D002 --> D025
    D003 --> D025
    D024 --> D025
    D000 --> D026
    D001 --> D026
    D002 --> D026
    D003 --> D026
    D025 --> D026
    D000 --> D027
    D001 --> D027
    D002 --> D027
    D003 --> D027
    D026 --> D027
    D000 --> D028
    D001 --> D028
    D002 --> D028
    D003 --> D028
    D027 --> D028
    D000 --> D029
    D001 --> D029
    D002 --> D029
    D003 --> D029
    D028 --> D029
    D000 --> D030
    D001 --> D030
    D002 --> D030
    D003 --> D030
    D029 --> D030
    D000 --> D031
    D001 --> D031
    D002 --> D031
    D003 --> D031
    D030 --> D031
    D000 --> D032
    D001 --> D032
    D002 --> D032
    D003 --> D032
    D031 --> D032
```

## Schemas & Specifications

```mermaid
graph LR
    D004["004 Output Standard Specificatio"]
    D018["018 Visual Language Standard (VL"]
    D034["034 Unified Object Specification"]
    D035["035 Entity Specification (ES)"]
    D036["036 Relationship Specification ("]
    D037["037 Knowledge Object Specificati"]
    D038["038 Event Specification (EVS)"]
    D039["039 Database Schema Specificatio"]
    D040["040 API Specification (APIS)"]
    D041["041 Event Bus Specification (EBS"]
    D042["042 AI Agent Specification (AIAS"]
    D043["043 Prompt Protocol Specificatio"]
    D321["321 IIF Documentary Ontology"]
    D322["322 IIF JSON Schema Library (JSL"]
    D000 --> D004
    D001 --> D004
    D002 --> D004
    D000 --> D018
    D001 --> D018
    D002 --> D018
    D004 --> D018
    D000 --> D034
    D001 --> D034
    D002 --> D034
    D018 --> D034
    D000 --> D035
    D001 --> D035
    D002 --> D035
    D034 --> D035
    D000 --> D036
    D001 --> D036
    D002 --> D036
    D035 --> D036
    D000 --> D037
    D001 --> D037
    D002 --> D037
    D036 --> D037
    D000 --> D038
    D001 --> D038
    D002 --> D038
    D037 --> D038
    D000 --> D039
    D001 --> D039
    D002 --> D039
    D038 --> D039
    D000 --> D040
    D001 --> D040
    D002 --> D040
    D039 --> D040
    D000 --> D041
    D001 --> D041
    D002 --> D041
    D040 --> D041
    D000 --> D042
    D001 --> D042
    D002 --> D042
    D041 --> D042
    D000 --> D043
    D001 --> D043
    D002 --> D043
    D042 --> D043
    D000 --> D321
    D001 --> D321
    D002 --> D321
    D043 --> D321
    D000 --> D322
    D001 --> D322
    D002 --> D322
    D321 --> D322
```

## Operations & Governance

```mermaid
graph LR
    D101["101 AI Agent Contract Specificat"]
    D102["102 Workflow Template Library (W"]
    D103["103 Interview Workflow Master (I"]
    D104["104 Documentary Orchestration En"]
    D105["105 Documentary Quality Assuranc"]
    D106["106 Documentary Governance Frame"]
    D107["107 Reference Implementation (RI"]
    D108["108 File Structure Standard (FSS"]
    D109["109 Configuration Standard (CS)"]
    D110["110 Project Bootstrap Guide (PBG"]
    D111["111 AI Agent Development Guide ("]
    D000 --> D101
    D001 --> D101
    D002 --> D101
    D003 --> D101
    D033 --> D101
    D000 --> D102
    D001 --> D102
    D002 --> D102
    D003 --> D102
    D033 --> D102
    D101 --> D102
    D000 --> D103
    D001 --> D103
    D002 --> D103
    D003 --> D103
    D033 --> D103
    D102 --> D103
    D000 --> D104
    D001 --> D104
    D002 --> D104
    D003 --> D104
    D033 --> D104
    D103 --> D104
    D000 --> D105
    D001 --> D105
    D002 --> D105
    D003 --> D105
    D033 --> D105
    D104 --> D105
    D000 --> D106
    D001 --> D106
    D002 --> D106
    D003 --> D106
    D033 --> D106
    D105 --> D106
    D000 --> D107
    D001 --> D107
    D002 --> D107
    D003 --> D107
    D033 --> D107
    D106 --> D107
    D000 --> D108
    D001 --> D108
    D002 --> D108
    D003 --> D108
    D033 --> D108
    D107 --> D108
    D000 --> D109
    D001 --> D109
    D002 --> D109
    D003 --> D109
    D033 --> D109
    D108 --> D109
    D000 --> D110
    D001 --> D110
    D002 --> D110
    D003 --> D110
    D033 --> D110
    D109 --> D110
    D000 --> D111
    D001 --> D111
    D002 --> D111
    D003 --> D111
    D033 --> D111
    D110 --> D111
```

## Documentary Methodology

```mermaid
graph LR
    D200["200 Documentary Methodology Foun"]
    D201["201 Oral History Interview Metho"]
    D202["202 Memory Extraction Techniques"]
    D203["203 Documentary Question Design "]
    D204["204 Documentary Listening Framew"]
    D205["205 Documentary Observation Meth"]
    D206["206 Documentary Verification Met"]
    D207["207 Documentary Evidence Framewo"]
    D208["208 Documentary Archive Methodol"]
    D209["209 Documentary Photograph Analy"]
    D210["210 Documentary Knowledge Synthe"]
    D211["211 Documentary Timeline Methodo"]
    D212["212 Documentary Place Methodolog"]
    D213["213 Documentary Entity Methodolo"]
    D214["214 Documentary Story Graph Meth"]
    D215["215 Documentary Content Repurpos"]
    D216["216 Documentary Analytics Method"]
    D217["217 Documentary Community Collab"]
    D218["218 Human-AI Collaboration Metho"]
    D219["219 Documentary Intelligence The"]
    D000 --> D200
    D001 --> D200
    D002 --> D200
    D000 --> D201
    D001 --> D201
    D002 --> D201
    D200 --> D201
    D000 --> D202
    D001 --> D202
    D002 --> D202
    D201 --> D202
    D000 --> D203
    D001 --> D203
    D002 --> D203
    D202 --> D203
    D000 --> D204
    D001 --> D204
    D002 --> D204
    D203 --> D204
    D000 --> D205
    D001 --> D205
    D002 --> D205
    D204 --> D205
    D000 --> D206
    D001 --> D206
    D002 --> D206
    D205 --> D206
    D000 --> D207
    D001 --> D207
    D002 --> D207
    D206 --> D207
    D000 --> D208
    D001 --> D208
    D002 --> D208
    D207 --> D208
    D000 --> D209
    D001 --> D209
    D002 --> D209
    D208 --> D209
    D000 --> D210
    D001 --> D210
    D002 --> D210
    D209 --> D210
    D000 --> D211
    D001 --> D211
    D002 --> D211
    D210 --> D211
    D000 --> D212
    D001 --> D212
    D002 --> D212
    D211 --> D212
    D000 --> D213
    D001 --> D213
    D002 --> D213
    D212 --> D213
    D000 --> D214
    D001 --> D214
    D002 --> D214
    D213 --> D214
    D000 --> D215
    D001 --> D215
    D002 --> D215
    D214 --> D215
    D000 --> D216
    D001 --> D216
    D002 --> D216
    D215 --> D216
    D000 --> D217
    D001 --> D217
    D002 --> D217
    D216 --> D217
    D000 --> D218
    D001 --> D218
    D002 --> D218
    D217 --> D218
    D000 --> D219
    D001 --> D219
    D002 --> D219
    D218 --> D219
```

## Runtime & Agents

```mermaid
graph LR
    D301["301 IIF Runtime Engine"]
    D302["302 IIF Workflow Engine"]
    D303["303 IIF Agent Engine"]
    D304["304 IIF Agent Catalog"]
    D305["305 IIF Agent Specification Stan"]
    D306["306 Knowledge Extraction Agent ("]
    D307["307 Entity Resolution Agent (ERA"]
    D308["308 Relationship Extraction Agen"]
    D309["309 Timeline Extraction Agent (T"]
    D310["310 Story Discovery Agent (SDA)"]
    D311["311 IIF Verification Engine"]
    D312["312 Evidence Verification Agent "]
    D313["313 Source Reliability Agent (SR"]
    D314["314 Historical Verification Agen"]
    D315["315 Community Verification Agent"]
    D316["316 Identity Verification Agent "]
    D317["317 IIF Research Intelligence En"]
    D318["318 IIF Knowledge Reuse Engine ("]
    D319["319 IIF Prompt Operating System "]
    D320["320 IIF Memory Operating System "]
    D323["323 IIF Agent Communication Prot"]
    D324["324 IIF Event Bus Architecture ("]
    D325["325 IIF Runtime Orchestration En"]
    D000 --> D301
    D001 --> D301
    D002 --> D301
    D300 --> D301
    D000 --> D302
    D001 --> D302
    D002 --> D302
    D300 --> D302
    D301 --> D302
    D000 --> D303
    D001 --> D303
    D002 --> D303
    D300 --> D303
    D302 --> D303
    D000 --> D304
    D001 --> D304
    D002 --> D304
    D300 --> D304
    D303 --> D304
    D000 --> D305
    D001 --> D305
    D002 --> D305
    D300 --> D305
    D304 --> D305
    D000 --> D306
    D001 --> D306
    D002 --> D306
    D300 --> D306
    D305 --> D306
    D000 --> D307
    D001 --> D307
    D002 --> D307
    D300 --> D307
    D306 --> D307
    D000 --> D308
    D001 --> D308
    D002 --> D308
    D300 --> D308
    D307 --> D308
    D000 --> D309
    D001 --> D309
    D002 --> D309
    D300 --> D309
    D308 --> D309
    D000 --> D310
    D001 --> D310
    D002 --> D310
    D300 --> D310
    D309 --> D310
    D000 --> D311
    D001 --> D311
    D002 --> D311
    D300 --> D311
    D310 --> D311
    D000 --> D312
    D001 --> D312
    D002 --> D312
    D300 --> D312
    D311 --> D312
    D000 --> D313
    D001 --> D313
    D002 --> D313
    D300 --> D313
    D312 --> D313
    D000 --> D314
    D001 --> D314
    D002 --> D314
    D300 --> D314
    D313 --> D314
    D000 --> D315
    D001 --> D315
    D002 --> D315
    D300 --> D315
    D314 --> D315
    D000 --> D316
    D001 --> D316
    D002 --> D316
    D300 --> D316
    D315 --> D316
    D000 --> D317
    D001 --> D317
    D002 --> D317
    D300 --> D317
    D316 --> D317
    D000 --> D318
    D001 --> D318
    D002 --> D318
    D300 --> D318
    D317 --> D318
    D000 --> D319
    D001 --> D319
    D002 --> D319
    D300 --> D319
    D318 --> D319
    D000 --> D320
    D001 --> D320
    D002 --> D320
    D300 --> D320
    D319 --> D320
    D000 --> D323
    D001 --> D323
    D002 --> D323
    D300 --> D323
    D320 --> D323
    D000 --> D324
    D001 --> D324
    D002 --> D324
    D300 --> D324
    D323 --> D324
    D000 --> D325
    D001 --> D325
    D002 --> D325
    D300 --> D325
    D324 --> D325
```

## Appendix

```mermaid
graph LR
    D400["400 Institutional Methodology Pa"]
    D000 --> D400
    D001 --> D400
    D002 --> D400
```
