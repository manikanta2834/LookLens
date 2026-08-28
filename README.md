<div align="center">

# 🔮 LookLens

### **Your Phone's AI Eye — See. Understand. Act.**

### **100% Offline • Zero Cloud • Zero Data Leakage • NPU Accelerated**

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=1,23,30&height=220&section=header&text=LOOKLENS&fontSize=60&fontColor=24ffcd&animation=twinkling&fontAlignY=38&desc=On-Device%20Multimodal%20AI%20Vision%20Engine&descAlignY=62&descSize=20" width="100%"/>
</p>

<p align="center">

![Snapdragon](https://img.shields.io/badge/Snapdragon_8_Gen_3-Hexagon_NPU-EA0029?style=for-the-badge)
![Flutter](https://img.shields.io/badge/Flutter-3.24-02569B?style=for-the-badge\&logo=flutter)
![ONNX](https://img.shields.io/badge/ONNX_Runtime-Mobile-005CED?style=for-the-badge)
![QNN](https://img.shields.io/badge/Qualcomm-QNN_HTP-FF5352?style=for-the-badge)
![Offline](https://img.shields.io/badge/AI-100%25_Offline-24FFCD?style=for-the-badge)
![Privacy](https://img.shields.io/badge/Privacy-Zero_Cloud-34A853?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-white?style=for-the-badge)

</p>

> 🏆 **iQOO Hackathon 2026 — Productivity & Accessibility**
>
> **A privacy-first multimodal AI assistant that runs directly on smartphone silicon.**

</div>

---

# 🚀 What is LookLens?

**LookLens is an on-device multimodal AI vision engine that turns an iQOO smartphone into an intelligent visual assistant.**

Instead of sending camera frames to a remote server, LookLens captures, preprocesses, understands, reasons about, and responds to visual information **directly on the device**.

Point the camera at:

* 💻 Source code
* 📄 Documents
* ✍️ Handwritten forms
* 💊 Medicine labels
* 🚦 Road and transit signs
* 🍱 Food and product labels
* 🧾 Bills and receipts
* 🌐 Multilingual text
* ♿ Objects and surroundings

…and LookLens converts what the camera sees into **structured, actionable intelligence**.

### The core idea

```text
              ┌─────────────────────────┐
              │        CAMERA 📷        │
              └────────────┬────────────┘
                           │
                           ▼
              ┌─────────────────────────┐
              │   LOCAL PREPROCESSING   │
              │  Resize + Normalize     │
              └────────────┬────────────┘
                           │
                           ▼
              ┌─────────────────────────┐
              │     SNAPDRAGON NPU      │
              │    HEXAGON HTP v73      │
              └────────────┬────────────┘
                           │
                    ┌──────┴──────┐
                    ▼             ▼
              ┌──────────┐  ┌──────────┐
              │MiniCPM-V │  │  Qwen    │
              │ Vision   │  │ Reasoner │
              └────┬─────┘  └────┬─────┘
                   │             │
                   └──────┬──────┘
                          ▼
              ┌─────────────────────────┐
              │  STRUCTURED INSIGHT     │
              │ OCR • Reasoning • Code  │
              │ Translation • Actions   │
              └────────────┬────────────┘
                           │
                  ┌────────┴────────┐
                  ▼                 ▼
             📱 VISUAL UI       🔊 VOICE
```

**No cloud round-trip.
No API dependency.
No upload queue.
No waiting for network connectivity.**

---

# 🎯 The Problem

Modern visual AI is powerful, but most solutions depend on cloud infrastructure.

That creates four fundamental problems:

| Problem              | Traditional Vision AI   | LookLens               |
| -------------------- | ----------------------- | ---------------------- |
| Internet dependency  | ❌ Required              | ✅ Not required         |
| Data transmission    | ⚠️ Often uploaded       | ✅ Stays on-device      |
| Network latency      | ⚠️ Variable             | ✅ Local inference      |
| Offline environments | ❌ Limited               | ✅ Designed for offline |
| Recurring cloud cost | ⚠️ API / infrastructure | ✅ Local execution      |
| Continuous privacy   | ⚠️ Depends on provider  | ✅ Device-local         |

LookLens targets environments where **connectivity, latency, privacy, and accessibility matter simultaneously**.

### Real-world environments

```text
✈️ Aircraft cabins
🚇 Underground transit
🏥 Clinics & hospitals
🏫 Classrooms
🏭 Industrial environments
🌾 Rural regions
🏢 Enterprise environments
🔐 Privacy-sensitive workplaces
♿ Accessibility scenarios
```

---

# 💡 The LookLens Difference

LookLens is not simply an OCR application.

It combines:

```text
Vision
  +
OCR
  +
Multimodal Understanding
  +
Local Reasoning
  +
Voice Interaction
  +
Persistent Context
  +
NPU Acceleration
  +
Cross-device Productivity
```

into a single mobile pipeline.

---

# ⚡ Core Innovation Stack

## 01 — 🧠 On-Device Multimodal Intelligence

LookLens uses a dual-model architecture:

### 👁️ MiniCPM-V 2.6

Responsible for:

* Visual question answering
* Dense document understanding
* OCR
* Scene understanding
* Visual grounding
* Object/context interpretation

### 💬 Qwen2.5-1.5B-Instruct

Responsible for:

* Follow-up reasoning
* Summarization
* Code explanation
* Code refactoring
* Multilingual responses
* Contextual conversation

This creates a pipeline where the first model **sees** and the second model **reasons**.

```text
IMAGE
  ↓
MiniCPM-V
  ↓
Visual Understanding
  ↓
Structured Context
  ↓
Qwen2.5
  ↓
Reasoning / Action
  ↓
User
```

---

# 🔥 02 — Snapdragon Hexagon NPU Acceleration

LookLens is designed around the **Qualcomm Snapdragon 8 Gen 3 Hexagon Tensor Processor**.

The inference path is:

```text
PyTorch
   ↓
ONNX Export
   ↓
ONNX Graph Optimization
   ↓
INT4 Quantization
   ↓
ONNX Runtime Mobile
   ↓
Qualcomm QNN Execution Provider
   ↓
Hexagon HTP
   ↓
NPU Inference
```

This allows computationally intensive AI workloads to move away from a conventional CPU-only pipeline and onto dedicated AI acceleration.

---

# 🗜️ 03 — INT4 Quantization

Large multimodal models are difficult to deploy on smartphones.

LookLens addresses this through aggressive model optimization.

| Model         |     Original | Quantized | Approx. Size |
| ------------- | -----------: | --------: | -----------: |
| MiniCPM-V 2.6 |  ~13 GB FP16 |      INT4 |      ~3.2 GB |
| Qwen2.5-1.5B  | ~3.1 GB FP16 |      INT4 |      ~1.2 GB |
| **Combined**  | **~16.1 GB** |  **INT4** |  **~4.4 GB** |

### Why INT4?

```text
Lower memory footprint
        ↓
Better mobile deployment
        ↓
Lower memory bandwidth pressure
        ↓
Higher inference efficiency
        ↓
Practical local AI
```

---

# 🔐 04 — Privacy by Architecture

Privacy isn't treated as a setting.

It is part of the architecture.

```text
                 INTERNET
                    ❌
                    │
                    │
CAMERA ──► DEVICE ──┼──► CLOUD
            │       │
            │       X
            ▼
       LOCAL AI
            │
     ┌──────┴──────┐
     ▼             ▼
   NPU           SQLite
     │
     ▼
  RESULT
```

### LookLens principle

> **The image doesn't need to leave the phone to become useful.**

The application is designed around:

* Local inference
* Local session storage
* Local TTS
* Local reasoning
* Offline-first operation
* No required cloud vision API

---

# ♿ 05 — Accessibility First

LookLens is designed to be more than a productivity tool.

The camera becomes an additional sensory interface.

### Example

A visually impaired user points the phone toward an object:

```text
Camera
  ↓
Visual Understanding
  ↓
Scene Description
  ↓
Local Reasoning
  ↓
Speech Output
```

The result can be delivered through audio rather than requiring the user to read a screen.

### Accessibility capabilities

* 🔊 Spoken scene descriptions
* 🎙️ Voice queries
* 📖 Document reading
* 🌐 Multilingual understanding
* 🧭 Environmental interpretation
* 📝 Hands-free interaction

---

# 🗣️ 06 — Voice + Vision

LookLens combines two interfaces:

```text
                LOOKLENS
                   │
          ┌────────┴────────┐
          │                 │
       👁️ VISION          🎙️ VOICE
          │                 │
          └────────┬────────┘
                   ▼
              AI CONTEXT
                   │
                   ▼
               🔊 OUTPUT
```

Example interaction:

> **User:** "What is this?"

> **LookLens:** "This is a technical document containing a Java method."

> **User:** "Explain line 14."

> **LookLens:** "Line 14 may cause a null reference because..."

No re-upload.

No new cloud request.

The conversation remains within the local application pipeline.

---

# 💻 07 — Developer Mode

LookLens can become an AI coding companion through the camera.

### Workflow

```text
Camera
  ↓
Capture Code
  ↓
OCR / Visual Parsing
  ↓
Code Context
  ↓
Qwen Reasoning
  ↓
Bug Detection
  ↓
Explanation
  ↓
Refactored Code
```

### Example

```text
📷 Scan code

        ↓

🔍 Detect syntax / structure

        ↓

🧠 Analyze logic

        ↓

⚠️ Identify potential issue

        ↓

💡 Explain problem

        ↓

✨ Generate improved version
```

This turns the smartphone camera into a portable development assistant.

---

# 📱 08 — Smart Result Cards

Instead of returning an unstructured wall of text, LookLens converts AI output into contextual UI cards.

Example:

```text
┌─────────────────────────────────────┐
│ 🔍 CODE ANALYSIS                    │
├─────────────────────────────────────┤
│                                     │
│ ⚠️ Potential NullPointerException   │
│                                     │
│ Line: 14                            │
│ Severity: Medium                   │
│                                     │
│ WHY                                 │
│ Object may be accessed before      │
│ initialization.                    │
│                                     │
│ [ Explain ] [ Fix ] [ Copy Code ]  │
└─────────────────────────────────────┘
```

Possible action chips:

```text
[ Explain ]
[ Translate ]
[ Summarize ]
[ Fix ]
[ Read Aloud ]
[ Copy ]
[ Save ]
[ Ask Follow-up ]
```

---

# 📊 09 — Hardware Telemetry

A dedicated telemetry layer can expose the value of hardware acceleration during demos.

### Example dashboard

```text
╭──────────────────────────────────────╮
│        LOOKLENS NPU TELEMETRY        │
├──────────────────────────────────────┤
│                                      │
│  AI ACCELERATOR                      │
│  ████████████████████  ACTIVE        │
│                                      │
│  MODEL                               │
│  MiniCPM-V 2.6 INT4                  │
│                                      │
│  EXECUTION                           │
│  Hexagon HTP                         │
│                                      │
│  INFERENCE                           │
│  ~240ms – 2.1s                       │
│                                      │
│  NETWORK                             │
│  ● DISCONNECTED                      │
│                                      │
│  CLOUD REQUESTS                      │
│  0                                   │
│                                      │
╰──────────────────────────────────────╯
```

This makes the underlying hardware acceleration **visible to judges**, instead of hiding it behind a normal AI interface.

---

# 🏗️ System Architecture

```mermaid
graph TD

    U[👤 User]

    subgraph UI["🎨 Flutter Presentation Layer"]
        CAM[📷 Camera]
        GAL[🖼️ Gallery]
        VOICE[🎙️ Voice Input]
        TTS[🔊 TTS Output]
        HUD[🎯 Bounding Box HUD]
        RESULT[📱 Result Cards]
    end

    subgraph APP["⚙️ Application Layer"]
        PRE[📐 Image Preprocessing]
        SESSION[🧠 Session Controller]
        STATE[⚡ Riverpod State]
        DB[(🗄️ SQLite)]
        BRIDGE[🔗 Office Kit Bridge]
    end

    subgraph RUNTIME["⚡ Native AI Runtime"]
        ORT[ONNX Runtime Mobile]
        QNN[Qualcomm QNN EP]
        HTP[Hexagon HTP]
    end

    subgraph MODELS["🧠 Quantized AI"]
        VISION[👁️ MiniCPM-V 2.6 INT4]
        REASON[💬 Qwen2.5-1.5B INT4]
    end

    U --> CAM
    U --> GAL
    U --> VOICE

    CAM --> PRE
    GAL --> PRE

    PRE --> SESSION
    SESSION --> ORT
    ORT --> QNN
    QNN --> HTP

    HTP --> VISION
    HTP --> REASON

    VISION --> SESSION
    REASON --> SESSION

    SESSION --> RESULT
    SESSION --> TTS
    SESSION --> DB
    SESSION --> BRIDGE

    VOICE --> SESSION
```

---

# 🔄 End-to-End Execution Pipeline

```mermaid
sequenceDiagram

    actor User
    participant Camera
    participant Flutter
    participant QNN
    participant NPU
    participant Vision
    participant Reasoner
    participant SQLite
    participant TTS

    User->>Camera: Point & Capture

    Camera->>Flutter: 1080p Frame

    Flutter->>Flutter: Resize to 448×448
    Flutter->>Flutter: Normalize Tensor

    Flutter->>QNN: Submit Tensor
    QNN->>NPU: Hardware Execution

    NPU->>Vision: Visual Inference
    Vision-->>NPU: Visual Context

    NPU->>Reasoner: Context + Query
    Reasoner-->>NPU: Structured Reasoning

    NPU-->>Flutter: AI Result

    Flutter->>SQLite: Save Session

    Flutter->>TTS: Generate Audio

    Flutter-->>User: Visual + Voice Result
```

---

# 🧠 Model Architecture

## Vision Model

```text
MiniCPM-V 2.6
       │
       ├── OCR
       ├── Visual Q&A
       ├── Scene Understanding
       ├── Document Understanding
       └── Visual Grounding
```

## Reasoning Model

```text
Qwen2.5-1.5B-Instruct
       │
       ├── Reasoning
       ├── Summarization
       ├── Translation
       ├── Code Explanation
       └── Code Refactoring
```

### Combined intelligence

```text
           CAMERA
              │
              ▼
       ┌─────────────┐
       │  VISION AI  │
       └──────┬──────┘
              │
        Visual Context
              │
              ▼
       ┌─────────────┐
       │ REASONING AI│
       └──────┬──────┘
              │
              ▼
        Structured AI
              │
       ┌──────┼──────┐
       ▼      ▼      ▼
     Screen  Voice  Actions
```

---

# ⚡ Performance & Hardware Benchmark

The project targets hardware-accelerated inference through Snapdragon Hexagon HTP.

### Reference benchmark figures

```text
CPU / Cortex-X4
████████████████████████████████  ~15.2s

Adreno GPU / FP16
██████████                       ~4.8s

Hexagon HTP / INT4
█                                ~0.24–2.1s
```

### Reference metrics

| Metric                    |          Reference |
| ------------------------- | -----------------: |
| CPU inference             |         ~15,200 ms |
| GPU FP16                  |          ~4,800 ms |
| Hexagon HTP INT4          | ~240 ms – 2,100 ms |
| NPU power target          |            ~200 mW |
| Quantized model footprint |            ~4.4 GB |

> ⚠️ **Benchmark note:** Performance varies with model execution path, thermal state, device configuration, input size, and runtime implementation. Measurements shown here should be treated as project/reference measurements and should be reproduced on the target iQOO device before presenting them as final benchmark results.

---

# 🧩 Flutter Architecture

```text
lib/
│
├── main.dart
│
├── core/
│   ├── constants/
│   │   └── colors.dart
│   └── network/
│       └── connectivity.dart
│
├── data/
│   ├── datasources/
│   │   └── local/
│   │       ├── database_helper.dart
│   │       └── onnx_npu_provider.dart
│   │
│   └── models/
│       └── scan_result.dart
│
├── domain/
│   └── usecases/
│       └── analyze_scene.dart
│
├── presentation/
│   ├── providers/
│   │   └── scan_provider.dart
│   │
│   ├── screens/
│   │   ├── camera_screen.dart
│   │   ├── result_screen.dart
│   │   └── history_screen.dart
│   │
│   └── widgets/
│       ├── bounding_box_hud.dart
│       └── tts_narrator_pill.dart
│
└── platform/
    └── vivo_office_kit_bridge.dart
```

---

# 🎨 UI / UX Philosophy

LookLens uses a futuristic **Kinetic Obsidian** visual language.

### Design principles

```text
Minimal
   +
Dark
   +
High Contrast
   +
Fast Feedback
   +
Information Density
   +
Accessibility
```

### Interface components

* Glassmorphic result cards
* Real-time camera HUD
* Animated inference indicator
* Bounding-box overlays
* AI status indicator
* Voice waveform
* Action chips
* Session history
* NPU telemetry
* Offline status indicator

---

# 🔗 iQOO / Vivo Office Kit Integration

LookLens extends beyond the smartphone.

The device can become an AI companion for a desktop workflow.

### 📋 Clipboard Sync

```text
PHONE
  │
  │ Copy Refactored Code
  ▼
OFFICE KIT
  │
  ▼
LAPTOP CLIPBOARD
```

### 🖥️ Screen Mirroring

Judges can observe the mobile AI pipeline and telemetry on a larger display.

### 📦 Session Export

Stored sessions can be exported for:

* JSON
* CSV
* Debugging
* Documentation
* Enterprise workflows

---

# 🔒 Security Model

LookLens follows an **offline-first security architecture**.

```text
                    ┌───────────────┐
                    │    CAMERA     │
                    └───────┬───────┘
                            │
                            ▼
                    ┌───────────────┐
                    │ LOCAL MEMORY  │
                    └───────┬───────┘
                            │
                            ▼
                    ┌───────────────┐
                    │     NPU       │
                    └───────┬───────┘
                            │
                     ┌──────┴──────┐
                     ▼             ▼
                 AI RESULT      SQLite
                     │
                     ▼
                   USER
```

### No mandatory cloud dependency

LookLens does not require:

* Cloud vision APIs
* Remote inference servers
* API keys for core inference
* Continuous internet connectivity

---

# 🧪 Challenge Scenarios

LookLens is designed around practical visual intelligence scenarios.

| Scenario        | AI Capability                          |
| --------------- | -------------------------------------- |
| 💻 Code         | OCR + reasoning + refactoring          |
| 💊 Medicine     | Label reading + contextual explanation |
| 📄 Documents    | OCR + summarization                    |
| 🌐 Languages    | Translation + voice                    |
| 🚦 Signs        | Visual understanding                   |
| 🍱 Food         | Label / ingredient interpretation      |
| 🧾 Receipts     | Structured extraction                  |
| ♿ Accessibility | Scene narration                        |
| 🎓 Education    | Explain captured content               |
| 🏢 Enterprise   | Local document intelligence            |

---

# 🧭 Product Flow

```text
              OPEN LOOKLENS
                    │
                    ▼
             ┌────────────┐
             │ CAMERA HUD │
             └─────┬──────┘
                   │
             Capture Scene
                   │
                   ▼
          ┌──────────────────┐
          │ LOCAL PROCESSING │
          └────────┬─────────┘
                   │
                   ▼
             ⚡ NPU INFERENCE
                   │
                   ▼
          ┌──────────────────┐
          │ AI RESULT CARD   │
          └────────┬─────────┘
                   │
          ┌────────┼────────┐
          ▼        ▼        ▼
       Explain  Translate  Fix
          │        │        │
          └────────┼────────┘
                   ▼
              SAVE / SHARE
```

---

# 📦 Installation

## Requirements

* Flutter SDK `>=3.24.0`
* Android NDK `r26d+`
* Android ARM64 device
* Snapdragon 8 Gen 3 target device
* ONNX Runtime Mobile
* Qualcomm QNN runtime
* Compatible model artifacts

---

## Clone

```bash
git clone https://github.com/manikanta2834/Looklens.git

cd Looklens
```

---

## Install dependencies

```bash
flutter pub get
```

---

## Configure model assets

```bash
mkdir -p assets/models
```

Place the required quantized model artifacts inside the configured model directory.

For Qualcomm execution, place the appropriate QNN HTP runtime libraries under:

```text
android/app/src/main/jniLibs/arm64-v8a/
```

---

## Run

```bash
flutter run --release
```

---

# ⚙️ Configuration

Before running on the target device, verify:

```text
✓ ARM64 ABI
✓ Snapdragon compatibility
✓ QNN runtime
✓ HTP backend
✓ ONNX Runtime Mobile
✓ Quantized model files
✓ Camera permissions
✓ Microphone permissions
✓ Storage permissions
✓ TTS availability
```

---

# 🧪 Offline Validation

One of the most important LookLens demonstrations is the **Air-Gap Test**.

### Step 1

Launch LookLens.

### Step 2

Disable:

```text
Wi-Fi
Mobile Data
Bluetooth
```

### Step 3

Capture an image.

### Step 4

Ask a follow-up question.

### Step 5

Verify:

```text
AI inference       ✅
OCR                 ✅
Reasoning           ✅
TTS                 ✅
History             ✅
```

### Expected result

> **The core AI experience continues without an internet connection.**

---

# 🏆 Hackathon Demo Strategy

The strongest demo is not simply showing an AI answer.

It is proving **why on-device AI matters**.

## Demo Sequence

### 01 — Start with the problem

Show a normal visual AI workflow.

```text
Camera
  ↓
Upload
  ↓
Network
  ↓
Server
  ↓
Response
```

Then introduce LookLens.

```text
Camera
  ↓
Snapdragon NPU
  ↓
AI
  ↓
Response
```

---

### 02 — Kill the internet

Turn off:

```text
Wi-Fi ❌
Mobile Data ❌
```

Then perform a visual scan.

---

### 03 — Show the NPU

Open:

```text
NPU TELEMETRY
```

Show:

```text
Model
Backend
Inference
Network
Power
```

---

### 04 — Demonstrate multimodal reasoning

Scan source code.

Ask:

> "Find the bug."

Then:

> "Explain why."

Then:

> "Give me a better implementation."

---

### 05 — Demonstrate accessibility

Scan a document or object.

Enable voice narration.

Let LookLens describe the result.

---

### 06 — Demonstrate productivity

Copy the generated result to the connected workstation using the Office Kit bridge.

---

# ⏱️ 30-Hour Build Roadmap

```text
H0 ───────────────────────────── H30

│
├── H0–H2
│   Device + environment setup
│
├── H2–H6
│   Camera pipeline
│
├── H6–H10
│   ONNX + QNN integration
│
├── H10–H14
│   Core inference pipeline
│
├── H14–H18
│   UI + TTS + SQLite
│
├── H18–H22
│   Office Kit integration
│
├── H22–H26
│   Real-world scenario testing
│
└── H26–H30
    Benchmark + polish + pitch
```

---

# 📈 Future Roadmap

LookLens can evolve into a broader **on-device AI operating layer**.

## Phase 1 — Core Vision

* [x] Camera intelligence
* [x] Offline architecture
* [x] Quantized models
* [x] NPU execution
* [x] OCR
* [x] Voice output

## Phase 2 — Intelligence

* [ ] Long-term local memory
* [ ] Better visual grounding
* [ ] Advanced document understanding
* [ ] More languages
* [ ] Better code intelligence
* [ ] Personal local knowledge base

## Phase 3 — Device Intelligence

* [ ] System-wide visual assistant
* [ ] Smart notifications
* [ ] Context-aware actions
* [ ] On-device agent workflows
* [ ] Cross-device AI sessions

## Phase 4 — AI Everywhere

```text
             LOOKLENS
                 │
       ┌─────────┼─────────┐
       ▼         ▼         ▼
    Phone      Laptop    Wearables
       │         │         │
       └─────────┼─────────┘
                 ▼
          PRIVATE AI MESH
```

---

# 🌟 Why LookLens Matters

The long-term vision is bigger than an AI camera.

LookLens explores a future where:

> **AI doesn't always need a data center.**

A powerful smartphone already contains:

```text
CPU
GPU
NPU
Camera
Microphone
Display
Storage
Sensors
Connectivity
```

LookLens brings those components together into a single local intelligence pipeline.

---

# 🧠 Engineering Principles

### 1. Offline First

If the internet disappears, the core experience should remain useful.

### 2. Privacy by Design

Sensitive visual information should remain on the device whenever possible.

### 3. Hardware-Aware AI

Models should be optimized for the hardware they actually run on.

### 4. Human-Centered Output

AI should produce actions and explanations—not just raw tokens.

### 5. Accessibility as a Core Feature

Voice and visual interaction should be first-class interfaces.

### 6. Measurable Performance

Inference latency, hardware utilization, memory footprint, and thermal behavior should be measurable.

---

# 📊 Technical Snapshot

| Layer            | Technology                     |
| ---------------- | ------------------------------ |
| UI               | Flutter 3.24                   |
| Language         | Dart                           |
| State Management | Riverpod                       |
| Camera           | Android Camera2                |
| Runtime          | ONNX Runtime Mobile            |
| Hardware Backend | Qualcomm QNN                   |
| Accelerator      | Hexagon HTP                    |
| Vision Model     | MiniCPM-V 2.6 INT4             |
| Reasoning Model  | Qwen2.5-1.5B INT4              |
| Storage          | SQLite                         |
| Voice            | Offline TTS                    |
| Connectivity     | Offline-first                  |
| Device Target    | Snapdragon 8 Gen 3             |
| Architecture     | Dual-model multimodal pipeline |

---

# 🏅 Key Differentiators

```text
┌────────────────────────────────────────────────────┐
│                  LOOKLENS                          │
├────────────────────────────────────────────────────┤
│                                                    │
│  ⚡ NPU-FIRST       → Snapdragon Hexagon HTP       │
│  🔐 PRIVATE        → Local inference              │
│  🌐 OFFLINE        → No mandatory cloud           │
│  👁️ MULTIMODAL     → Vision + reasoning          │
│  🎙️ ACCESSIBLE     → Voice interaction            │
│  💻 DEVELOPER      → Code intelligence             │
│  📱 MOBILE-NATIVE  → Designed for smartphone      │
│  🔗 PRODUCTIVE     → Cross-device workflow         │
│                                                    │
└────────────────────────────────────────────────────┘
```

---

# 🧑‍💻 Team

| Role                  | Responsibility                             |
| --------------------- | ------------------------------------------ |
| 🎨 Frontend & UI/UX   | Flutter, Camera, HUD, animations           |
| 🧠 AI / NPU Systems   | Models, ONNX, INT4, QNN, HTP               |
| 🔗 Integration & Demo | SQLite, Office Kit, testing, documentation |

---

# 🤝 Contributing

Contributions are welcome.

```bash
# Fork the repository

# Create a feature branch
git checkout -b feature/your-feature

# Commit changes
git commit -m "feat: add your feature"

# Push
git push origin feature/your-feature

# Open a Pull Request
```

---

# 📜 License

This project is released under the **MIT License**.

See [`LICENSE`](LICENSE) for details.

---

# 🔮 Final Vision

<div align="center">

## **LOOK AT THE WORLD.**

## **UNDERSTAND IT LOCALLY.**

## **ACT INSTANTLY.**

### 👁️ Vision

### 🧠 Intelligence

### ⚡ NPU

### 🔐 Privacy

### ♿ Accessibility

---

**LookLens — The AI Eye inside your phone.**

**Built for the iQOO Hackathon 2026 · Chennai City Battle · Productivity & Accessibility**

</div>
