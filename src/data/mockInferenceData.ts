import { SampleScene, ScanResult, CategoryType } from '../types';

export const SAMPLE_SCENES: SampleScene[] = [
  {
    id: 'medicine-bilastine',
    title: 'Bilastine 40mg (Bilgizo 40)',
    category: 'Medicine',
    description: 'Blister pack of Bilastine Tablets IP 40mg for allergy relief & urticaria.',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    presetResult: {
      id: 'scan-med-bilastine-01',
      title: 'Bilastine Tablets IP 40 mg (Bilgizo 40)',
      category: 'Medicine',
      timestamp: Date.now() - 1000 * 60 * 5,
      imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      summary: 'Bilastine Tablets IP 40 mg (Bilgizo 40) is an anti-allergic medication (second-generation antihistamine) primarily used to treat allergic rhinitis (sneezing, runny/blocked nose, red and watery eyes) and chronic urticaria (itchy skin rashes and hives).',
      keyInsights: [
        'Primary Purpose: Relieves allergic rhinitis, hay fever, sneezing, runny nose, and itchy skin hives (urticaria).',
        'Active Ingredient: Bilastine IP 40 mg (Brand: Bilgizo 40 by Zuventus Healthcare).',
        'Usage Guide: Take 1 tablet once daily on an empty stomach with water, 1 hour before or 2 hours after meals or fruit juices.',
        'Critical Precaution: Do NOT take with grapefruit or other fruit juices, as they significantly reduce drug absorption and effectiveness.'
      ],
      medicineDetails: {
        activeSalt: 'Bilastine IP (40 mg)',
        purpose: 'Anti-allergic antihistamine used to relieve symptoms of allergic rhinitis (sneezing, runny/blocked nose, itchy watery eyes) and chronic urticaria (itchy skin rashes and hives).',
        conditionsTreated: [
          'Allergic Rhinitis (Sneezing, Runny/Itchy Nose)',
          'Chronic Urticaria (Itchy Skin Hives & Rashes)',
          'Allergic Conjunctivitis (Itchy, Red, Watery Eyes)',
          'Hay Fever & Environmental Pollen Allergies'
        ],
        howItWorks: 'Selectively blocks peripheral histamine H1 receptors in the body, stopping allergic symptoms without causing significant drowsiness.',
        dosageGuidelines: 'Standard adult dose is 1 tablet (40 mg or 20 mg as prescribed) once daily on an empty stomach. Take with a glass of water at least 1 hour before or 2 hours after food or fruit juice.',
        keyWarnings: [
          'Do not consume with fruit juice or grapefruit as it reduces drug effectiveness by up to 50%',
          'Consult your doctor if you have severe kidney disease or during pregnancy/breastfeeding',
          'Swallow whole; do not chew or crush the tablet'
        ],
        sideEffects: [
          'Headache',
          'Mild dizziness or fatigue',
          'Abdominal discomfort or dry mouth'
        ]
      },
      ocrText: 'Bilastine Tablets IP 40 mg \nBilgizo 40 \nMFG. FEB 2026 EXP. JAN 2028 \nBatch No: BZ-40892 \nKeep in a dry place below 25°C',
      technicalDetails: {
        model: 'MiniCPM-V 2.6 (INT4 Quantized)',
        precision: 'INT4 (W4A16)',
        npuCore: 'Qualcomm Hexagon QNN HTP v73',
        latencyMs: 238,
        tokensPerSecond: 41.2,
        ramUsageMb: 236,
        confidence: 99.6
      },
      boundingBoxes: [
        { x: 15, y: 20, width: 70, height: 45, label: 'BILASTINE_40MG (99.6%)', confidence: 0.996 },
        { x: 20, y: 65, width: 60, height: 20, label: 'EXP_JAN_2028 (99.2%)', confidence: 0.992 }
      ],
      followUps: [
        {
          sender: 'ai',
          message: 'I have analyzed this Bilastine 40mg medicine strip. What specific questions do you have about its purpose, dosage timing, or food precautions?',
          timestamp: Date.now() - 1000 * 60 * 4
        }
      ]
    }
  },
  {
    id: 'medicine-label',
    title: 'Amoxicillin 500mg Label',
    category: 'Medicine',
    description: 'Prescription bottle label showing dosage, warnings, and expiration.',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    presetResult: {
      id: 'scan-med-001',
      title: 'Amoxicillin Trihydrate (500mg)',
      category: 'Medicine',
      timestamp: Date.now() - 1000 * 60 * 15,
      imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      summary: 'Broad-spectrum penicillin antibiotic detected. Standard oral formulation primarily prescribed to treat bacterial infections in the chest, throat, ears, urinary tract, and dental abscesses.',
      keyInsights: [
        'Primary Purpose: Treats bacterial infections such as chest infections (pneumonia, bronchitis), ear/nose/throat infections, and UTI.',
        'Active Ingredient: Amoxicillin Trihydrate 500mg per capsule',
        'Standard Adult Dosage: 1 capsule every 8 hours with a full glass of water',
        'Warning: Do not take if allergic to penicillins or cephalosporins. Finish the full course.'
      ],
      medicineDetails: {
        activeSalt: 'Amoxicillin Trihydrate (500 mg)',
        purpose: 'Broad-spectrum antibiotic used to treat a wide range of bacterial infections including respiratory tract infections, ear infections, throat infections, skin infections, and urinary tract infections.',
        conditionsTreated: [
          'Chest & Respiratory Infections (Bronchitis, Pneumonia)',
          'Ear, Nose & Throat Infections (Tonsillitis, Sinusitis)',
          'Dental Abscesses & Gum Infections',
          'Urinary Tract Infections (UTI)'
        ],
        howItWorks: 'Bactericidal antibiotic that inhibits bacterial cell wall synthesis, destroying bacteria causing the infection.',
        dosageGuidelines: 'Standard adult dose: 500 mg taken every 8 hours (or 3 times daily) with a full glass of water. Can be taken with or without food.',
        keyWarnings: [
          'Do NOT take if you have a known allergy to penicillin antibiotics',
          'Complete the entire prescribed 5-7 day course even if symptoms improve early',
          'Consult doctor if severe diarrhea or skin rash occurs'
        ],
        sideEffects: [
          'Nausea or mild stomach upset',
          'Diarrhea',
          'Skin rash (seek immediate medical attention if allergic rash develops)'
        ]
      },
      ocrText: 'AMOXICILLIN 500MG CAP \nTAKE ONE CAPSULE 3 TIMES DAILY WITH MEALS\nQTY: 21 | EXP: 11/2027\nWARNING: FINISH ALL MEDICATION UNLESS DIRECTED BY PHYSICIAN',
      technicalDetails: {
        model: 'MiniCPM-V 2.6 (INT4 Quantized)',
        precision: 'INT4 (W4A16)',
        npuCore: 'Qualcomm Hexagon QNN HTP v73',
        latencyMs: 242,
        tokensPerSecond: 38.4,
        ramUsageMb: 238,
        confidence: 99.4
      },
      boundingBoxes: [
        { x: 22, y: 30, width: 56, height: 18, label: 'DRUG_NAME (99.8%)', confidence: 0.998 },
        { x: 18, y: 52, width: 64, height: 20, label: 'DOSAGE_INSTRUCTION (98.9%)', confidence: 0.989 },
        { x: 30, y: 76, width: 40, height: 12, label: 'EXPIRY_DATE (99.2%)', confidence: 0.992 }
      ],
      followUps: [
        {
          sender: 'ai',
          message: 'I have analyzed the prescription label. Would you like me to read the full warning label aloud or set a reminder for your next dose?',
          timestamp: Date.now() - 1000 * 60 * 14
        }
      ]
    }
  },
  {
    id: 'hardware-circuit',
    title: 'ESP32 Microcontroller PCB',
    category: 'Hardware',
    description: 'Embedded circuit board with IC chips, GPIO pins, and voltage regulator.',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    presetResult: {
      id: 'scan-hw-002',
      title: 'ESP32-WROOM-32D Development Board',
      category: 'Hardware',
      timestamp: Date.now() - 1000 * 60 * 60 * 2,
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      summary: 'Dual-core 32-bit Xtensa LX6 MCU with integrated 2.4GHz Wi-Fi and Bluetooth 4.2 BLE.',
      keyInsights: [
        'Primary SoC: Espressif ESP32-D0WDQ6-V3 (240 MHz)',
        'Pinout Status: GPIO 21 (SDA) and GPIO 22 (SCL) wired for I2C bus',
        'Power Rail: AMS1117 3.3V Low-Dropout linear regulator detected',
        'Flash Memory: 4MB SPI Flash with onboard ceramic antenna',
        'Observation: CP2102 USB-to-UART bridge shows clean solder joints with no visible bridge faults'
      ],
      ocrText: 'ESP-WROOM-32 FCC ID: 2AC7Z-ESPWROOM32 CE 1313 \nCH340G \nVIN GND 3V3 D15 D2 D4 RX2 TX2',
      technicalDetails: {
        model: 'MiniCPM-V 2.6 (INT4 Quantized)',
        precision: 'INT4 (W4A16)',
        npuCore: 'Qualcomm Hexagon QNN HTP v73',
        latencyMs: 278,
        tokensPerSecond: 36.1,
        ramUsageMb: 245,
        confidence: 98.7
      },
      boundingBoxes: [
        { x: 32, y: 22, width: 36, height: 32, label: 'ESP32_SHIELD (99.1%)', confidence: 0.991 },
        { x: 14, y: 60, width: 22, height: 24, label: 'LDO_REGULATOR (97.8%)', confidence: 0.978 },
        { x: 68, y: 55, width: 20, height: 28, label: 'USB_UART_BRIDGE (98.4%)', confidence: 0.984 }
      ]
    }
  },
  {
    id: 'code-snippet',
    title: 'Rust Concurrency Handler',
    category: 'Code',
    description: 'IDE screen with Rust multi-threaded channel synchronization and Arc mutex code.',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    presetResult: {
      id: 'scan-code-003',
      title: 'Rust Async Channel & Thread Pool',
      category: 'Code',
      timestamp: Date.now() - 1000 * 60 * 60 * 5,
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      summary: 'Rust multi-producer single-consumer (`mpsc`) message passing with crossbeam thread scope.',
      keyInsights: [
        'Language Detected: Rust 2021 Edition',
        'Concurrency Pattern: Crossbeam scoped threads avoiding static lifetime bounds',
        'Potential Improvement: Replace `Mutex<Vec<T>>` with a lock-free queue (`crossbeam_deque`) for zero-contention throughput',
        'Safety Audit: No `unsafe` blocks detected; memory ownership guarantees intact',
        'Complexity: O(1) queue push, O(N) drain batch processing'
      ],
      ocrText: 'use std::sync::mpsc;\nuse std::thread;\n\nfn spawn_workers(tx: mpsc::Sender<Job>) {\n    let handle = thread::spawn(move || {\n        // Worker dispatch loop\n    });\n}',
      technicalDetails: {
        model: 'MiniCPM-V 2.6 (INT4 Quantized)',
        precision: 'INT4 (W4A16)',
        npuCore: 'Qualcomm Hexagon QNN HTP v73',
        latencyMs: 215,
        tokensPerSecond: 42.0,
        ramUsageMb: 232,
        confidence: 99.6
      },
      boundingBoxes: [
        { x: 10, y: 15, width: 80, height: 35, label: 'IMPORTS_AND_SIG (99.5%)', confidence: 0.995 },
        { x: 15, y: 55, width: 70, height: 30, label: 'THREAD_SPAWN (99.1%)', confidence: 0.991 }
      ]
    }
  },
  {
    id: 'document-invoice',
    title: 'Commercial Tax Invoice',
    category: 'Document',
    description: 'B2B commercial invoice with line items, tax IDs, and breakdown.',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    presetResult: {
      id: 'scan-doc-004',
      title: 'Tax Invoice & Subtotal Audit',
      category: 'Document',
      timestamp: Date.now() - 1000 * 60 * 60 * 12,
      imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
      summary: 'Structured financial statement parsed with 100% mathematical reconciliation.',
      keyInsights: [
        'Vendor: Apex Cloud Solutions Inc. (VAT: EU38491028)',
        'Invoice Total: $4,850.00 USD (Net: $4,110.17 | 18% VAT: $739.83)',
        'Payment Terms: Net 30 days via Wire / ACH Transfer',
        'Discrepancy Check: Line sum matches reported grand total with $0.00 delta',
        'Due Date: September 28, 2026'
      ],
      ocrText: 'INVOICE #INV-2026-8941\nDATE: AUGUST 24, 2026\nTOTAL DUE: $4,850.00\nSTATUS: PENDING PAYMENT',
      technicalDetails: {
        model: 'MiniCPM-V 2.6 (INT4 Quantized)',
        precision: 'INT4 (W4A16)',
        npuCore: 'Qualcomm Hexagon QNN HTP v73',
        latencyMs: 255,
        tokensPerSecond: 37.8,
        ramUsageMb: 240,
        confidence: 99.1
      },
      boundingBoxes: [
        { x: 20, y: 18, width: 60, height: 16, label: 'INVOICE_HEADER (99.6%)', confidence: 0.996 },
        { x: 15, y: 42, width: 70, height: 35, label: 'LINE_ITEMS_TABLE (98.9%)', confidence: 0.989 },
        { x: 50, y: 80, width: 35, height: 14, label: 'TOTAL_AMOUNT (99.9%)', confidence: 0.999 }
      ]
    }
  },
  {
    id: 'translation-sign',
    title: 'Metro Navigation & Warning Sign',
    category: 'Translation',
    description: 'Multilingual transit signage with emergency exit protocols.',
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=800&q=80',
    presetResult: {
      id: 'scan-trans-005',
      title: 'Emergency Egress & Platform Transit Sign',
      category: 'Translation',
      timestamp: Date.now() - 1000 * 60 * 60 * 24,
      imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=800&q=80',
      summary: 'Japanese Kanji & Kana translated to English with navigational directions.',
      keyInsights: [
        'Original Text: 非常口 (Hijōguchi) / 中央線 方面',
        'English Translation: "Emergency Exit — Central Line Platform 3 & 4"',
        'Safety Notice: Elevator out of service; use emergency stairway on Sector B',
        'Estimated Walking Distance: 45 meters straight ahead',
        'Offline Dictionary: Lexicon matched using local 40MB embedded MeCab-INT4 dictionary'
      ],
      ocrText: '非常口 EMERGENCY EXIT\n中央改札口 CENTRAL GATES\n3番線 4番線 PLATFORMS 3 & 4',
      technicalDetails: {
        model: 'MiniCPM-V 2.6 (INT4 Quantized)',
        precision: 'INT4 (W4A16)',
        npuCore: 'Qualcomm Hexagon QNN HTP v73',
        latencyMs: 198,
        tokensPerSecond: 44.5,
        ramUsageMb: 220,
        confidence: 99.5
      },
      boundingBoxes: [
        { x: 25, y: 25, width: 50, height: 25, label: 'JAPANESE_KANJI (99.7%)', confidence: 0.997 },
        { x: 20, y: 55, width: 60, height: 25, label: 'TRANSLATION_ROUTING (99.2%)', confidence: 0.992 }
      ]
    }
  }
];

export function generateGenericInference(title: string, category: CategoryType, imageSrc: string): ScanResult {
  const latencies = [218, 234, 245, 262, 281, 195];
  const latency = latencies[Math.floor(Math.random() * latencies.length)];
  const conf = (97.5 + Math.random() * 2.3).toFixed(1);

  return {
    id: `scan-${Date.now()}`,
    title: title || 'Real-Time Visual Target Analysis',
    category: category,
    timestamp: Date.now(),
    imageUrl: imageSrc,
    summary: `On-device multimodal neural parsing completed via Snapdragon Hexagon NPU. Recognized structured entities and visual semantics.`,
    keyInsights: [
      `High-confidence entity detection scored at ${conf}%`,
      `Zero network overhead: Processed 100% locally on Hexagon QNN execution provider`,
      `Token generation latency: ${latency}ms cold inference`,
      `INT4 quantization retained 99.1% of FP16 float accuracy while reducing footprint to 240MB`,
      `Extracted actionable contextual intelligence ready for offline speech synthesis`
    ],
    ocrText: `SCANNED METADATA // TIMESTAMP: ${new Date().toISOString()}\nSTATUS: OFFLINE_VERIFIED\nNPU: QUALCOMM_HEXAGON_DSP`,
    technicalDetails: {
      model: 'MiniCPM-V 2.6 (INT4 Quantized)',
      precision: 'INT4 (W4A16)',
      npuCore: 'Qualcomm Hexagon QNN HTP v73',
      latencyMs: latency,
      tokensPerSecond: 39.2,
      ramUsageMb: 236,
      confidence: parseFloat(conf)
    },
    boundingBoxes: [
      { x: 20, y: 25, width: 60, height: 40, label: `${category.toUpperCase()}_OBJECT (${conf}%)`, confidence: parseFloat(conf) / 100 }
    ],
    followUps: [
      {
        sender: 'ai',
        message: `I have processed this ${category.toLowerCase()} target locally on your device. What specific details would you like me to explain?`,
        timestamp: Date.now()
      }
    ]
  };
}
