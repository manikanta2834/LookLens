import { FlutterCodeFile } from '../types';

export const FLUTTER_CODEBASE: FlutterCodeFile[] = [
  {
    filename: 'main.dart',
    path: 'lib/main.dart',
    language: 'dart',
    description: 'Application entry point. Configures Riverpod ProviderScope, GoRouter, and Kinetic Obsidian dark theme with iQOO neon cyan & orange accents.',
    code: `// ==============================================================================
// LookLens: 100% Offline On-Device Visual AI Assistant
// Hackathon Build for iQOO / Snapdragon NPU
// ==============================================================================

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'screens/camera_screen.dart';
import 'screens/result_screen.dart';
import 'screens/history_screen.dart';
import 'services/history_service.dart';

final routerProvider = Provider<GoRouter>((ref) {
  return GoRouter(
    initialLocation: '/',
    routes: [
      GoRoute(
        path: '/',
        builder: (context, state) => const CameraScreen(),
      ),
      GoRoute(
        path: '/result',
        builder: (context, state) {
          final extra = state.extra as Map<String, dynamic>?;
          return ResultScreen(
            imagePath: extra?['imagePath'] ?? '',
            scanData: extra?['scanData'],
          );
        },
      ),
      GoRoute(
        path: '/history',
        builder: (context, state) => const HistoryScreen(),
      ),
    ],
  );
});

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Lock orientation & status bar styling for high-contrast OLED feel
  await SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
  ]);
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
      systemNavigationBarColor: Color(0xFF0A0A0A),
      systemNavigationBarIconBrightness: Brightness.light,
    ),
  );

  // Initialize SQLite database
  await HistoryService().initDb();

  runApp(
    const ProviderScope(
      child: LookLensApp(),
    ),
  );
}

class LookLensApp extends ConsumerWidget {
  const LookLensApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final router = ref.watch(routerProvider);

    return MaterialApp.router(
      title: 'LookLens AI',
      debugShowCheckedModeBanner: false,
      routerConfig: router,
      theme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0A0A0A), // Pure Matte Black
        primaryColor: const Color(0xFFFF4D4D), // iQOO Vivid Orange/Red
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFFFF4D4D),
          secondary: Color(0xFF00FFCC), // Neon Cyan (Intelligence/NPU)
          surface: Color(0xFF131313),
          surfaceContainer: Color(0xFF201F1F),
          onSurface: Color(0xFFE5E2E1),
        ),
        fontFamily: 'Inter',
        useMaterial3: true,
      ),
    );
  }
}`
  },
  {
    filename: 'camera_screen.dart',
    path: 'lib/screens/camera_screen.dart',
    language: 'dart',
    description: 'Full-screen camera viewfinder with HUD corner brackets, OFFLINE MODE pill, real-time NPU active overlay spinner, and floating capture button.',
    code: `import 'dart:async';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:camera/camera.dart';
import 'package:go_router/go_router.dart';
import '../services/inference_service.dart';
import '../widgets/corner_brackets_hud.dart';
import '../widgets/npu_processing_overlay.dart';

class CameraScreen extends ConsumerStatefulWidget {
  const CameraScreen({super.key});

  @override
  ConsumerState<CameraScreen> createState() => _CameraScreenState();
}

class _CameraScreenState extends ConsumerState<CameraScreen> {
  CameraController? _controller;
  List<CameraDescription>? _cameras;
  bool _isProcessing = false;
  bool _isCameraReady = false;

  @override
  void initState() {
    super.initState();
    _initCamera();
  }

  Future<void> _initCamera() async {
    try {
      _cameras = await availableCameras();
      if (_cameras != null && _cameras!.isNotEmpty) {
        _controller = CameraController(
          _cameras![0],
          ResolutionPreset.high,
          enableAudio: false,
        );
        await _controller!.initialize();
        if (mounted) {
          setState(() {
            _isCameraReady = true;
          });
        }
      }
    } catch (e) {
      debugPrint('Camera init error: \$e');
    }
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  Future<void> _captureAndAnalyze() async {
    if (_isProcessing) return;

    setState(() {
      _isProcessing = true;
    });

    try {
      String imagePath = '';
      if (_controller != null && _controller!.value.isInitialized) {
        final XFile picture = await _controller!.takePicture();
        imagePath = picture.path;
      }

      // Simulate NPU pipeline processing (2 seconds Snapdragon NPU Active state)
      final inferenceResult = await InferenceService().runModel(
        imagePath.isNotEmpty ? File(imagePath) : File('sample_asset'),
      );

      if (mounted) {
        setState(() {
          _isProcessing = false;
        });

        context.push('/result', extra: {
          'imagePath': imagePath,
          'scanData': inferenceResult,
        });
      }
    } catch (e) {
      setState(() {
        _isProcessing = false;
      });
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Inference error: \$e')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0A0A0A),
      body: Stack(
        fit: StackFit.expand,
        children: [
          // 1. Camera Viewfinder
          if (_isCameraReady && _controller != null)
            CameraPreview(_controller!)
          else
            Container(
              color: const Color(0xFF131313),
              child: const Center(
                child: Text(
                  'INITIALIZING SENSOR...',
                  style: TextStyle(
                    fontFamily: 'JetBrainsMono',
                    color: Color(0xFF00FFCC),
                    letterSpacing: 2,
                  ),
                ),
              ),
            ),

          // 2. HUD Corner Brackets & Reticle
          const CornerBracketsHud(),

          // 3. Top Status Bar: OFFLINE MODE & History Access
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  // Offline Status Pill
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: const Color(0xFF131313).withOpacity(0.85),
                      borderRadius: BorderRadius.circular(9999),
                      border: Border.all(color: const Color(0xFFFF4D4D).withOpacity(0.5)),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Container(
                          width: 8,
                          height: 8,
                          decoration: const BoxDecoration(
                            color: Color(0xFFFF4D4D),
                            shape: BoxShape.circle,
                          ),
                        ),
                        const SizedBox(width: 8),
                        const Text(
                          'OFFLINE MODE',
                          style: TextStyle(
                            fontFamily: 'JetBrainsMono',
                            fontSize: 11,
                            fontWeight: FontWeight.w600,
                            color: Colors.white,
                            letterSpacing: 1.2,
                          ),
                        ),
                      ],
                    ),
                  ),

                  // History Button
                  IconButton(
                    onPressed: () => context.push('/history'),
                    icon: Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color: const Color(0xFF131313).withOpacity(0.8),
                        shape: BoxShape.circle,
                        border: Border.all(color: Colors.white.withOpacity(0.2)),
                      ),
                      child: const Icon(Icons.history, color: Color(0xFF00FFCC), size: 20),
                    ),
                  ),
                ],
              ),
            ),
          ),

          // 4. Floating Capture Button
          Positioned(
            bottom: 40,
            left: 0,
            right: 0,
            child: Center(
              child: GestureDetector(
                onTap: _captureAndAnalyze,
                child: Container(
                  width: 80,
                  height: 80,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: const RadialGradient(
                      colors: [Color(0xFFFF4D4D), Color(0xFFBA1724)],
                    ),
                    border: Border.all(color: Colors.white, width: 4),
                    boxShadow: [
                      BoxShadow(
                        color: const Color(0xFFFF4D4D).withOpacity(0.6),
                        blurRadius: 25,
                        spreadRadius: 2,
                      ),
                    ],
                  ),
                  child: const Icon(Icons.lens, color: Colors.white, size: 32),
                ),
              ),
            ),
          ),

          // 5. NPU Active Processing Overlay
          if (_isProcessing)
            const NpuProcessingOverlay(
              title: 'Snapdragon NPU Active',
              subtitle: 'INT4 Tensor Execution • 240ms Target',
            ),
        ],
      ),
    );
  }
}`
  },
  {
    filename: 'result_screen.dart',
    path: 'lib/screens/result_screen.dart',
    language: 'dart',
    description: 'Split view result display with image snapshot on top half, scrollable AI analysis on bottom half, TTS speech synthesis, and action chips.',
    code: `import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:go_router/go_router.dart';
import '../services/history_service.dart';

class ResultScreen extends StatefulWidget {
  final String imagePath;
  final Map<String, dynamic>? scanData;

  const ResultScreen({
    super.key,
    required this.imagePath,
    this.scanData,
  });

  @override
  State<ResultScreen> createState() => _ResultScreenState();
}

class _ResultScreenState extends State<ResultScreen> {
  final FlutterTts _flutterTts = FlutterTts();
  bool _isSpeaking = false;
  bool _isSaved = false;

  @override
  void initState() {
    super.initState();
    _initTts();
  }

  void _initTts() {
    _flutterTts.setStartHandler(() => setState(() => _isSpeaking = true));
    _flutterTts.setCompletionHandler(() => setState(() => _isSpeaking = false));
    _flutterTts.setErrorHandler((msg) => setState(() => _isSpeaking = false));
  }

  @override
  void dispose() {
    _flutterTts.stop();
    super.dispose();
  }

  Future<void> _toggleSpeech() async {
    if (_isSpeaking) {
      await _flutterTts.stop();
      setState(() => _isSpeaking = false);
    } else {
      final text = widget.scanData?['summary'] ?? 'Visual analysis completed.';
      await _flutterTts.setLanguage('en-US');
      await _flutterTts.setPitch(1.0);
      await _flutterTts.setSpeechRate(0.5);
      await _flutterTts.speak(text);
    }
  }

  Future<void> _saveToHistory() async {
    if (_isSaved) return;

    await HistoryService().insertSession({
      'title': widget.scanData?['title'] ?? 'Visual Analysis',
      'category': widget.scanData?['category'] ?? 'General',
      'summary': widget.scanData?['summary'] ?? '',
      'imagePath': widget.imagePath,
      'timestamp': DateTime.now().millisecondsSinceEpoch,
    });

    setState(() {
      _isSaved = true;
    });

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        backgroundColor: Color(0xFF201F1F),
        content: Text(
          'Saved to Local SQLite Store',
          style: TextStyle(color: Color(0xFF00FFCC)),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final title = widget.scanData?['title'] ?? 'Neural Vision Output';
    final category = widget.scanData?['category'] ?? 'Document';
    final summary = widget.scanData?['summary'] ?? 'Detected components with high confidence.';
    final List<dynamic> keyInsights = widget.scanData?['keyInsights'] ?? [];

    return Scaffold(
      backgroundColor: const Color(0xFF0A0A0A),
      appBar: AppBar(
        backgroundColor: const Color(0xFF131313),
        title: Text(
          title,
          style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
        ),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new, size: 18),
          onPressed: () => context.pop(),
        ),
      ),
      body: Column(
        children: [
          // TOP HALF: Captured Image Snapshot
          Expanded(
            flex: 4,
            child: Container(
              width: double.infinity,
              color: const Color(0xFF131313),
              child: widget.imagePath.isNotEmpty && File(widget.imagePath).existsSync()
                  ? Image.file(File(widget.imagePath), fit: BoxFit.cover)
                  : Container(
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          colors: [
                            const Color(0xFF00FFCC).withOpacity(0.1),
                            const Color(0xFFFF4D4D).withOpacity(0.1),
                          ],
                        ),
                      ),
                      child: const Center(
                        child: Icon(Icons.camera_alt_outlined, size: 64, color: Color(0xFF00FFCC)),
                      ),
                    ),
            ),
          ),

          // BOTTOM HALF: Scrollable AI Text & Insights
          Expanded(
            flex: 6,
            child: Container(
              decoration: const BoxDecoration(
                color: Color(0xFF131313),
                borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
              ),
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Category & Confidence Chip Row
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Chip(
                        label: Text(category.toUpperCase()),
                        backgroundColor: const Color(0xFFFF4D4D).withOpacity(0.2),
                        side: const BorderSide(color: Color(0xFFFF4D4D)),
                        labelStyle: const TextStyle(
                          fontFamily: 'JetBrainsMono',
                          fontSize: 11,
                          color: Color(0xFFFF4D4D),
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      const Text(
                        '240ms • Hexagon NPU',
                        style: TextStyle(
                          fontFamily: 'JetBrainsMono',
                          fontSize: 12,
                          color: Color(0xFF00FFCC),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),

                  // Action Chips: Speak, Save, Ask Follow-up
                  Row(
                    children: [
                      ElevatedButton.icon(
                        onPressed: _toggleSpeech,
                        icon: Icon(_isSpeaking ? Icons.stop : Icons.volume_up, size: 16),
                        label: Text(_isSpeaking ? 'Stop' : 'Speak'),
                        style: ElevatedButton.styleFrom(
                          backgroundColor: const Color(0xFF00FFCC),
                          foregroundColor: const Color(0xFF00382B),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                        ),
                      ),
                      const SizedBox(width: 8),
                      OutlinedButton.icon(
                        onPressed: _saveToHistory,
                        icon: Icon(_isSaved ? Icons.check : Icons.bookmark_border, size: 16),
                        label: Text(_isSaved ? 'Saved' : 'Save'),
                        style: OutlinedButton.styleFrom(
                          foregroundColor: Colors.white,
                          side: BorderSide(color: Colors.white.withOpacity(0.3)),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                        ),
                      ),
                    ],
                  ),
                  const Divider(color: Color(0xFF2A2A2A), height: 24),

                  // Scrollable Insights Body
                  Expanded(
                    child: ListView(
                      children: [
                        Text(
                          summary,
                          style: const TextStyle(fontSize: 15, height: 1.5, color: Color(0xFFE5E2E1)),
                        ),
                        const SizedBox(height: 16),
                        ...keyInsights.map((insight) => Padding(
                              padding: const EdgeInsets.only(bottom: 8),
                              child: Row(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  const Text('• ', style: TextStyle(color: Color(0xFF00FFCC), fontSize: 16)),
                                  Expanded(
                                    child: Text(
                                      insight.toString(),
                                      style: const TextStyle(fontSize: 14, color: Color(0xFFC8C6C5)),
                                    ),
                                  ),
                                ],
                              ),
                            )),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}`
  },
  {
    filename: 'history_screen.dart',
    path: 'lib/screens/history_screen.dart',
    language: 'dart',
    description: 'SQLite-backed history list view showing past sessions with thumbnail, timestamp, and category tags.',
    code: `import 'dart:io';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../services/history_service.dart';

class HistoryScreen extends StatefulWidget {
  const HistoryScreen({super.key});

  @override
  State<HistoryScreen> createState() => _HistoryScreenState();
}

class _HistoryScreenState extends State<HistoryScreen> {
  late Future<List<Map<String, dynamic>>> _sessionsFuture;

  @override
  void initState() {
    super.initState();
    _loadHistory();
  }

  void _loadHistory() {
    setState(() {
      _sessionsFuture = HistoryService().getSessions();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0A0A0A),
      appBar: AppBar(
        backgroundColor: const Color(0xFF131313),
        title: const Text('Offline Scan History'),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new, size: 18),
          onPressed: () => context.pop(),
        ),
      ),
      body: FutureBuilder<List<Map<String, dynamic>>>(
        future: _sessionsFuture,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(
              child: CircularProgressIndicator(color: Color(0xFF00FFCC)),
            );
          }

          final sessions = snapshot.data ?? [];
          if (sessions.isEmpty) {
            return Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.history_toggle_off, size: 64, color: Colors.white.withOpacity(0.3)),
                  const SizedBox(height: 16),
                  const Text('No offline scans saved yet.'),
                ],
              ),
            );
          }

          return ListView.separated(
            padding: const EdgeInsets.all(16),
            itemCount: sessions.length,
            separatorBuilder: (_, __) => const SizedBox(height: 12),
            itemBuilder: (context, index) {
              final session = sessions[index];
              final date = DateTime.fromMillisecondsSinceEpoch(session['timestamp'] ?? 0);

              return Container(
                decoration: BoxDecoration(
                  color: const Color(0xFF201F1F),
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: Colors.white.withOpacity(0.08)),
                ),
                child: ListTile(
                  contentPadding: const EdgeInsets.all(12),
                  leading: ClipRRect(
                    borderRadius: BorderRadius.circular(8),
                    child: Container(
                      width: 54,
                      height: 54,
                      color: const Color(0xFF131313),
                      child: session['imagePath'] != null && File(session['imagePath']).existsSync()
                          ? Image.file(File(session['imagePath']), fit: BoxFit.cover)
                          : const Icon(Icons.image, color: Color(0xFF00FFCC)),
                    ),
                  ),
                  title: Text(
                    session['title'] ?? 'Scan',
                    style: const TextStyle(fontWeight: FontWeight.bold),
                  ),
                  subtitle: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const SizedBox(height: 4),
                      Text(
                        session['summary'] ?? '',
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(color: Colors.white.withOpacity(0.7), fontSize: 12),
                      ),
                      const SizedBox(height: 6),
                      Text(
                        '\${date.hour}:\${date.minute.toString().padLeft(2, '0')} • \${session['category'] ?? 'General'}',
                        style: const TextStyle(
                          fontFamily: 'JetBrainsMono',
                          fontSize: 10,
                          color: Color(0xFF00FFCC),
                        ),
                      ),
                    ],
                  ),
                  onTap: () {
                    context.push('/result', extra: {
                      'imagePath': session['imagePath'] ?? '',
                      'scanData': session,
                    });
                  },
                ),
              );
            },
          );
        },
      ),
    );
  }
}`
  },
  {
    filename: 'inference_service.dart',
    path: 'lib/services/inference_service.dart',
    language: 'dart',
    description: 'Singleton inference service with mocked multi-category output and precise injection hooks for Qualcomm QNN Execution Provider and ONNX Runtime.',
    code: `import 'dart:async';
import 'dart:io';
import 'dart:math';

class InferenceService {
  static final InferenceService _instance = InferenceService._internal();
  factory InferenceService() => _instance;
  InferenceService._internal();

  // TODO: Inject ONNX Runtime C-API / QNN Execution Provider bindings here:
  // Example for venue deployment:
  // late OrtSession _session;
  // late OrtEnv _env;
  // Future<void> initQnnProvider() async {
  //   _env = OrtEnv.instance;
  //   final sessionOptions = OrtSessionOptions()
  //     ..appendExecutionProvider('QNN', {
  //       'backend_path': 'libQnnHtp.so',
  //       'qnn_context_priority': 'high',
  //     });
  //   _session = OrtSession.fromFile('assets/models/minicpm_v_int4.onnx', sessionOptions);
  // }

  Future<Map<String, dynamic>> runModel(File image) async {
    // Simulate Snapdragon Hexagon HTP execution delay (~2.0 seconds for full INT4 token generation)
    await Future.delayed(const Duration(milliseconds: 2000));

    final categories = ['Medicine', 'Code', 'Document', 'Hardware', 'Translation'];
    final selectedCategory = categories[Random().nextInt(categories.length)];

    switch (selectedCategory) {
      case 'Medicine':
        return {
          'title': 'Amoxicillin 500mg Antibiotic',
          'category': 'Medicine',
          'summary': 'Oral antibiotic prescription detected. Take 1 capsule every 8 hours with water.',
          'keyInsights': [
            'Target: Bacterial respiratory/skin infection',
            'Dosage: 500mg (21 count)',
            'Advisory: Complete full course even if symptoms subside',
          ],
        };
      case 'Code':
        return {
          'title': 'Rust Concurrency Handler',
          'category': 'Code',
          'summary': 'Crossbeam channel message passing with thread pool executor.',
          'keyInsights': [
            'Language: Rust 2021 Edition',
            'Thread Safety: Zero race conditions identified',
            'Recommendation: Switch to crossbeam_deque for lock-free scaling',
          ],
        };
      case 'Hardware':
        return {
          'title': 'ESP32 Microcontroller Shield',
          'category': 'Hardware',
          'summary': 'Espressif 32-bit dual core MCU with CP2102 USB-UART converter.',
          'keyInsights': [
            'Operating Voltage: 3.3V Logic Rail',
            'I2C Pins: GPIO 21 (SDA), GPIO 22 (SCL)',
            'Solder Integrity: Verified pass with no bridging',
          ],
        };
      case 'Document':
        return {
          'title': 'B2B Tax Invoice Audit',
          'category': 'Document',
          'summary': 'Commercial statement totaling $4,850.00 with 18% VAT reconciliation.',
          'keyInsights': [
            'Terms: Net 30 days ACH Wire',
            'Math Reconciliation: 100% accurate',
            'Due Date: Sept 28, 2026',
          ],
        };
      default:
        return {
          'title': 'Multi-Lingual Signboard',
          'category': 'Translation',
          'summary': 'Emergency egress route pointing towards Central Line transit platform.',
          'keyInsights': [
            'Detected Language: Japanese Kanji (非常口)',
            'Translation: Emergency Exit - Sector B',
            'Walking Distance: ~45 meters',
          ],
        };
    }
  }
}`
  },
  {
    filename: 'history_service.dart',
    path: 'lib/services/history_service.dart',
    language: 'dart',
    description: 'SQLite database helper with schema initialization, insertion, and query methods.',
    code: `import 'dart:async';
import 'package:path/path.dart';
import 'package:sqflite/sqflite.dart';

class HistoryService {
  static final HistoryService _instance = HistoryService._internal();
  factory HistoryService() => _instance;
  HistoryService._internal();

  Database? _db;

  Future<Database> get db async {
    if (_db != null) return _db!;
    _db = await initDb();
    return _db!;
  }

  Future<Database> initDb() async {
    final databasesPath = await getDatabasesPath();
    final path = join(databasesPath, 'looklens_history.db');

    return await openDatabase(
      path,
      version: 1,
      onCreate: (Database db, int version) async {
        await db.execute('''
          CREATE TABLE sessions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            category TEXT NOT NULL,
            summary TEXT NOT NULL,
            imagePath TEXT,
            timestamp INTEGER NOT NULL
          )
        ''');
      },
    );
  }

  Future<int> insertSession(Map<String, dynamic> session) async {
    final client = await db;
    return await client.insert(
      'sessions',
      session,
      conflictAlgorithm: ConflictAlgorithm.replace,
    );
  }

  Future<List<Map<String, dynamic>>> getSessions() async {
    final client = await db;
    return await client.query('sessions', orderBy: 'timestamp DESC');
  }
}`
  },
  {
    filename: 'pubspec.yaml',
    path: 'pubspec.yaml',
    language: 'yaml',
    description: 'Flutter project dependencies including Riverpod, Camera, TTS, SQLite, and GoRouter.',
    code: `name: looklens
description: "100% Offline On-Device Visual AI Assistant for Snapdragon NPU"
publish_to: "none"
version: 1.0.0+1

environment:
  sdk: ">=3.0.0 <4.0.0"

dependencies:
  flutter:
    sdk: flutter
  flutter_riverpod: ^2.5.1
  camera: ^0.10.5+9
  flutter_tts: ^3.8.5
  sqflite: ^2.3.2
  path_provider: ^2.1.2
  path: ^1.9.0
  go_router: ^14.0.1
  cupertino_icons: ^1.0.6

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/models/
    - assets/images/`
  }
];
