# Master Index

All 103 finalized documents in the iDurazi Intelligence Framework, grouped by module.
Original document numbering (000-400) is preserved unchanged; only location changed.


## Core (`docs/core/`)

Foundational, non-negotiable documents. Every other document in the framework must be consistent with these.

| # | Document | Depends on |
|---|---|---|
| 000 | [Project Charter](core/000_project_charter.md) | — |
| 001 | [System Constitution](core/001_system_constitution.md) | 000 |
| 002 | [Data Model](core/002_data_model.md) | 001 |

## Architecture (`docs/architecture/`)

System-level architecture: how the whole framework, and its two major sub-systems (documentary OS, IIF runtime), fit together.

| # | Document | Depends on |
|---|---|---|
| 003 | [iDurazi Intelligence Framework Architecture](architecture/003_system_architecture.md) | 000, 001, 002 |
| 005 | [Intelligence Model Specification](architecture/005_intelligence_model.md) | 000, 001, 002, 003 |
| 033 | [Documentary Operating System Architecture (DOSA)](architecture/033_documentary_operating_system_architecture.md) | 000, 001, 002, 005 |
| 300 | [iDurazi Intelligence Framework Operating System](architecture/300_iif_operating_system.md) | 000, 001, 002, 033 |
| 399 | [iDurazi Intelligence Framework — Execution Blueprint](architecture/399_iif_execution_blueprint.md) | 000, 001, 002, 300 |

## Intelligence Engines (`docs/engines/`)

The 29 capability engines that turn raw interview and archival material into structured, verifiable, publishable knowledge.

| # | Document | Depends on |
|---|---|---|
| 006 | [Decision Engine Specification](engines/006_decision_engine.md) | 000, 001, 002, 003 |
| 007 | [Interview Analysis Engine (IAE)](engines/007_interview_analysis_engine.md) | 000, 001, 002, 003, 006 |
| 008 | [Ingestion Engine](engines/008_ingestion_engine.md) | 000, 001, 002, 003, 007 |
| 009 | [Knowledge Extraction Engine (KEE)](engines/009_knowledge_extraction_engine.md) | 000, 001, 002, 003, 008 |
| 010 | [Relationship Engine (RE)](engines/010_relationship_engine.md) | 000, 001, 002, 003, 009 |
| 011 | [Verification Engine (VE)](engines/011_verification_engine.md) | 000, 001, 002, 003, 010 |
| 012 | [Story Intelligence Engine (SIE)](engines/012_story_intelligence_engine.md) | 000, 001, 002, 003, 011 |
| 013 | [Opportunity Intelligence Engine (OIE)](engines/013_opportunity_engine.md) | 000, 001, 002, 003, 012 |
| 014 | [Editorial Intelligence Engine (EIE)](engines/014_editorial_intelligence_engine.md) | 000, 001, 002, 003, 013 |
| 015 | [Visual Intelligence Engine (VIE)](engines/015_visual_intelligence_engine.md) | 000, 001, 002, 003, 014 |
| 016 | [Editing Intelligence Engine (EIE)](engines/016_editing_intelligence_engine.md) | 000, 001, 002, 003, 015 |
| 017 | [Audio Intelligence Engine (AIE)](engines/017_audio_intelligence_engine.md) | 000, 001, 002, 003, 016 |
| 019 | [Graphics Intelligence Engine (GIE)](engines/019_graphics_intelligence_engine.md) | 000, 001, 002, 003, 017 |
| 020 | [Graphic Component Framework (GCF)](engines/020_graphic_component_framework.md) | 000, 001, 002, 003, 019 |
| 021 | [Lower Third Intelligence Engine (LTIE)](engines/021_lower_third_engine.md) | 000, 001, 002, 003, 020 |
| 022 | [Quote Card Intelligence Engine (QCIE)](engines/022_quote_card_engine.md) | 000, 001, 002, 003, 021 |
| 023 | [Archive Card Intelligence Engine (ACIE)](engines/023_archive_card_engine.md) | 000, 001, 002, 003, 022 |
| 024 | [Location Card Intelligence Engine (LCIE)](engines/024_location_card_engine.md) | 000, 001, 002, 003, 023 |
| 025 | [Timeline Graphics Intelligence Engine (TGIE)](engines/025_timeline_graphics_engine.md) | 000, 001, 002, 003, 024 |
| 026 | [Research Intelligence Engine (RIE)](engines/026_research_intelligence_engine.md) | 000, 001, 002, 003, 025 |
| 027 | [Content Intelligence Engine (CIE)](engines/027_content_intelligence_engine.md) | 000, 001, 002, 003, 026 |
| 028 | [Knowledge Asset Management Engine (KAME)](engines/028_knowledge_asset_management_engine.md) | 000, 001, 002, 003, 027 |
| 029 | [Publishing Intelligence Engine (PIE)](engines/029_publishing_intelligence_engine.md) | 000, 001, 002, 003, 028 |
| 030 | [Community Intelligence Engine (CoIE)](engines/030_community_intelligence_engine.md) | 000, 001, 002, 003, 029 |
| 031 | [Analytics Intelligence Engine (AIE)](engines/031_analytics_intelligence_engine.md) | 000, 001, 002, 003, 030 |
| 032 | [Feedback Intelligence Engine (FIE)](engines/032_feedback_intelligence_engine.md) | 000, 001, 002, 003, 031 |

## Schemas & Specifications (`docs/schemas/`)

Object, data, event, API, and prompt-protocol specifications that all engines and agents must conform to.

| # | Document | Depends on |
|---|---|---|
| 004 | [Output Standard Specification](schemas/004_output_standard.md) | 000, 001, 002 |
| 018 | [Visual Language Standard (VLS)](schemas/018_visual_language_standard.md) | 000, 001, 002, 004 |
| 034 | [Unified Object Specification (UOS)](schemas/034_unified_object_specification.md) | 000, 001, 002, 018 |
| 035 | [Entity Specification (ES)](schemas/035_entity_specification.md) | 000, 001, 002, 034 |
| 036 | [Relationship Specification (RS)](schemas/036_relationship_specification.md) | 000, 001, 002, 035 |
| 037 | [Knowledge Object Specification (KOS)](schemas/037_knowledge_object_specification.md) | 000, 001, 002, 036 |
| 038 | [Event Specification (EVS)](schemas/038_event_specification.md) | 000, 001, 002, 037 |
| 039 | [Database Schema Specification (DSS)](schemas/039_database_schema_specification.md) | 000, 001, 002, 038 |
| 040 | [API Specification (APIS)](schemas/040_api_specification.md) | 000, 001, 002, 039 |
| 041 | [Event Bus Specification (EBS)](schemas/041_event_bus_specification.md) | 000, 001, 002, 040 |
| 042 | [AI Agent Specification (AIAS)](schemas/042_ai_agent_specification.md) | 000, 001, 002, 041 |
| 043 | [Prompt Protocol Specification (PPS)](schemas/043_prompt_protocol_specification.md) | 000, 001, 002, 042 |
| 321 | [IIF Documentary Ontology](schemas/321_documentary_ontology.md) | 000, 001, 002, 043 |
| 322 | [IIF JSON Schema Library (JSL)](schemas/322_json_schema_library.md) | 000, 001, 002, 321 |

## Operations & Governance (`docs/operations/`)

How the framework is run day to day: workflows, orchestration, QA, governance, bootstrap, configuration.

| # | Document | Depends on |
|---|---|---|
| 101 | [AI Agent Contract Specification (ACS)](operations/101_agent_contract_specification.md) | 000, 001, 002, 003, 033 |
| 102 | [Workflow Template Library (WTL)](operations/102_workflow_template_library.md) | 000, 001, 002, 003, 033, 101 |
| 103 | [Interview Workflow Master (IWM)](operations/103_interview_workflow_master.md) | 000, 001, 002, 003, 033, 102 |
| 104 | [Documentary Orchestration Engine (DOE)](operations/104_orchestration_engine.md) | 000, 001, 002, 003, 033, 103 |
| 105 | [Documentary Quality Assurance Framework (DQAF)](operations/105_quality_assurance_framework.md) | 000, 001, 002, 003, 033, 104 |
| 106 | [Documentary Governance Framework (DGF)](operations/106_documentary_governance_framework.md) | 000, 001, 002, 003, 033, 105 |
| 107 | [Reference Implementation (RI)](operations/107_reference_implementation.md) | 000, 001, 002, 003, 033, 106 |
| 108 | [File Structure Standard (FSS)](operations/108_file_structure_standard.md) | 000, 001, 002, 003, 033, 107 |
| 109 | [Configuration Standard (CS)](operations/109_configuration_standard.md) | 000, 001, 002, 003, 033, 108 |
| 110 | [Project Bootstrap Guide (PBG)](operations/110_project_bootstrap_guide.md) | 000, 001, 002, 003, 033, 109 |
| 111 | [AI Agent Development Guide (ADG)](operations/111_agent_development_guide.md) | 000, 001, 002, 003, 033, 110 |

## Documentary Methodology (`docs/methodology/`)

The human-facing documentary methodology (interviewing, listening, verification, theory) that the engines encode in software.

| # | Document | Depends on |
|---|---|---|
| 200 | [Documentary Methodology Foundation (DMF)](methodology/200_documentary_methodology_foundation.md) | 000, 001, 002 |
| 201 | [Oral History Interview Methodology (OHIM)](methodology/201_oral_history_interview_methodology.md) | 000, 001, 002, 200 |
| 202 | [Memory Extraction Techniques (MET)](methodology/202_memory_extraction_techniques.md) | 000, 001, 002, 201 |
| 203 | [Documentary Question Design (DQD)](methodology/203_documentary_question_design.md) | 000, 001, 002, 202 |
| 204 | [Documentary Listening Framework (DLF)](methodology/204_documentary_listening_framework.md) | 000, 001, 002, 203 |
| 205 | [Documentary Observation Methodology (DOM)](methodology/205_documentary_observation_methodology.md) | 000, 001, 002, 204 |
| 206 | [Documentary Verification Methodology (DVM)](methodology/206_documentary_verification_methodology.md) | 000, 001, 002, 205 |
| 207 | [Documentary Evidence Framework (DEF)](methodology/207_documentary_evidence_framework.md) | 000, 001, 002, 206 |
| 208 | [Documentary Archive Methodology (DAM)](methodology/208_documentary_archive_methodology.md) | 000, 001, 002, 207 |
| 209 | [Documentary Photograph Analysis (DPA)](methodology/209_documentary_photograph_analysis.md) | 000, 001, 002, 208 |
| 210 | [Documentary Knowledge Synthesis (DKS)](methodology/210_documentary_knowledge_synthesis.md) | 000, 001, 002, 209 |
| 211 | [Documentary Timeline Methodology (DTM)](methodology/211_documentary_timeline_methodology.md) | 000, 001, 002, 210 |
| 212 | [Documentary Place Methodology (DPM)](methodology/212_documentary_place_methodology.md) | 000, 001, 002, 211 |
| 213 | [Documentary Entity Methodology (DEM)](methodology/213_documentary_entity_methodology.md) | 000, 001, 002, 212 |
| 214 | [Documentary Story Graph Methodology (DSGM)](methodology/214_documentary_story_graph_methodology.md) | 000, 001, 002, 213 |
| 215 | [Documentary Content Repurposing Methodology (DCRM)](methodology/215_documentary_content_repurposing_methodology.md) | 000, 001, 002, 214 |
| 216 | [Documentary Analytics Methodology (DAM2)](methodology/216_documentary_analytics_methodology.md) | 000, 001, 002, 215 |
| 217 | [Documentary Community Collaboration Methodology (DCCM)](methodology/217_documentary_community_collaboration_methodology.md) | 000, 001, 002, 216 |
| 218 | [Human-AI Collaboration Methodology (HACM)](methodology/218_human_ai_collaboration_methodology.md) | 000, 001, 002, 217 |
| 219 | [Documentary Intelligence Theory (DIT)](methodology/219_documentary_intelligence_theory.md) | 000, 001, 002, 218 |

## Runtime & Agents (`docs/runtime/`)

The IIF operating system runtime: concrete agent implementations, engines, protocols, and the orchestration layer.

| # | Document | Depends on |
|---|---|---|
| 301 | [IIF Runtime Engine](runtime/301_runtime_engine.md) | 000, 001, 002, 300 |
| 302 | [IIF Workflow Engine](runtime/302_workflow_engine.md) | 000, 001, 002, 300, 301 |
| 303 | [IIF Agent Engine](runtime/303_agent_engine.md) | 000, 001, 002, 300, 302 |
| 304 | [IIF Agent Catalog](runtime/304_agent_catalog.md) | 000, 001, 002, 300, 303 |
| 305 | [IIF Agent Specification Standard (ASS)](runtime/305_agent_specification_standard.md) | 000, 001, 002, 300, 304 |
| 306 | [Knowledge Extraction Agent (KEA)](runtime/306_knowledge_extraction_agent.md) | 000, 001, 002, 300, 305 |
| 307 | [Entity Resolution Agent (ERA)](runtime/307_entity_resolution_agent.md) | 000, 001, 002, 300, 306 |
| 308 | [Relationship Extraction Agent (REA)](runtime/308_relationship_extraction_agent.md) | 000, 001, 002, 300, 307 |
| 309 | [Timeline Extraction Agent (TEA)](runtime/309_timeline_extraction_agent.md) | 000, 001, 002, 300, 308 |
| 310 | [Story Discovery Agent (SDA)](runtime/310_story_discovery_agent.md) | 000, 001, 002, 300, 309 |
| 311 | [IIF Verification Engine](runtime/311_verification_engine.md) | 000, 001, 002, 300, 310 |
| 312 | [Evidence Verification Agent (EVA)](runtime/312_evidence_verification_agent.md) | 000, 001, 002, 300, 311 |
| 313 | [Source Reliability Agent (SRA)](runtime/313_source_reliability_agent.md) | 000, 001, 002, 300, 312 |
| 314 | [Historical Verification Agent (HVA)](runtime/314_historical_verification_agent.md) | 000, 001, 002, 300, 313 |
| 315 | [Community Verification Agent (CVA)](runtime/315_community_verification_agent.md) | 000, 001, 002, 300, 314 |
| 316 | [Identity Verification Agent (IVA)](runtime/316_identity_verification_agent.md) | 000, 001, 002, 300, 315 |
| 317 | [IIF Research Intelligence Engine](runtime/317_research_intelligence_engine.md) | 000, 001, 002, 300, 316 |
| 318 | [IIF Knowledge Reuse Engine (KRE)](runtime/318_knowledge_reuse_engine.md) | 000, 001, 002, 300, 317 |
| 319 | [IIF Prompt Operating System (POS)](runtime/319_prompt_operating_system.md) | 000, 001, 002, 300, 318 |
| 320 | [IIF Memory Operating System (MOS)](runtime/320_memory_operating_system.md) | 000, 001, 002, 300, 319 |
| 323 | [IIF Agent Communication Protocol (ACP)](runtime/323_agent_communication_protocol.md) | 000, 001, 002, 300, 320 |
| 324 | [IIF Event Bus Architecture (EBA)](runtime/324_event_bus_architecture.md) | 000, 001, 002, 300, 323 |
| 325 | [IIF Runtime Orchestration Engine (ROE)](runtime/325_runtime_orchestration_engine.md) | 000, 001, 002, 300, 324 |

## Appendix (`docs/appendix/`)

Supplementary institutional material.

| # | Document | Depends on |
|---|---|---|
| 400 | [Institutional Methodology Pack (IMP)](appendix/400_institutional_methodology_pack.md) | 000, 001, 002 |
