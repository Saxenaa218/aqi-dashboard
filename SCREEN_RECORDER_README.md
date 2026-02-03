# Screen Recorder for macOS

A powerful, lightweight screen recording application for macOS with menu bar integration. Record your screen with ease and control everything from the taskbar.

## Features

- **Menu Bar Integration**: Control recording directly from the macOS menu bar (taskbar)
- **Screen & Window Selection**: Choose to record entire screen or specific windows
- **Pause/Resume**: Pause and resume recordings without stopping
- **Real-time Timer**: See recording duration in real-time
- **File Size Estimation**: Monitor estimated file size during recording
- **High-Quality WebM Format**: Efficient video format with VP9 codec
- **System Tray Status Indicator**: Visual recording status in the menu bar
- **Simple UI**: Clean, intuitive interface built with React and Tailwind CSS

## System Requirements

- macOS 10.13 (High Sierra) or later
- Node.js 14.x or later
- Screen Recording permissions (will be requested on first use)

## Installation

### For End Users (Installing the App)

1. Download the `.dmg` file from the releases page
2. Open the `.dmg` file
3. Drag the Screen Recorder app to your Applications folder
4. Launch the app from Applications
5. Grant screen recording permissions when prompted (System Preferences → Security & Privacy → Privacy → Screen Recording)

### For Developers (Building from Source)

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Run in development mode:
   ```bash
   npm start
   ```
   This will start the React development server and launch the Electron app.

4. Build for production (macOS):
   ```bash
   npm run electron-pack-dmg
   ```
   The distributable will be created in the `dist` folder.

## Usage

### Starting a Recording

1. **Launch the app** - A menu bar icon will appear in your taskbar
2. **Click the menu bar icon** to open controls or click "Open Recorder Window"
3. **Select a source** - Choose which screen or window to record
4. **Click "Start Recording"** - Recording begins immediately
5. **Control from menu bar** - Use the menu bar icon to see status and stop recording

### During Recording

- **View Timer**: Recording duration is shown in real-time
- **Estimated Size**: File size estimate updates continuously
- **Pause/Resume**: Use the buttons to pause and resume
- **Stop**: Click "Stop Recording" to finish

### Saving Recordings

- When you stop recording, a save dialog will appear
- Choose your save location and filename
- Recordings are saved in WebM format (compatible with most video players)
- Convert to MP4 if needed using tools like HandBrake or FFmpeg

## Menu Bar Controls

The menu bar icon provides quick access to:
- **Recording Status**: Shows if actively recording
- **Start/Stop Recording**: Quick toggle from menu
- **Open Recorder Window**: Access full interface
- **Quit**: Exit the application

## Permissions

On first launch, macOS will request permission to:
- **Screen Recording**: Required to capture screen content
- **Microphone** (optional): If you want to add audio later

Grant these permissions in:
System Preferences → Security & Privacy → Privacy → Screen Recording

## Converting Videos

The app records in WebM format. To convert to MP4:

### Using FFmpeg (Command Line)
```bash
ffmpeg -i recording.webm -c:v libx264 -preset medium -crf 23 recording.mp4
```

### Using HandBrake (GUI)
1. Download HandBrake (free)
2. Open your WebM file
3. Choose MP4 preset
4. Click "Start Encode"

## Troubleshooting

### Recording not working
- Check screen recording permissions in System Preferences
- Restart the app after granting permissions
- Try selecting a different screen/window

### App not appearing in menu bar
- Check Activity Monitor to ensure the app is running
- Restart the app
- Try logging out and back in to macOS

### Video file won't play
- WebM files require VP9 codec support
- Try VLC Media Player (supports all formats)
- Convert to MP4 using the methods above

### Build errors
- Use Node.js 14.x or 16.x (avoid 18.x due to OpenSSL issues)
- Install with `--legacy-peer-deps` flag
- Clear node_modules and reinstall if issues persist

## Technical Details

### Built With
- **Electron**: Cross-platform desktop framework
- **React**: UI framework with TypeScript
- **Tailwind CSS**: Styling and responsive design
- **Electron Builder**: Packaging and distribution
- **MediaRecorder API**: Screen capture and encoding
- **WebRTC desktopCapturer**: Screen/window source selection

### Architecture
- `public/electron.js`: Main process (menu bar, tray icon, IPC)
- `src/pages/Recorder/`: React UI for recorder interface
- IPC communication between main and renderer processes
- MediaRecorder with WebM/VP9 codec for efficient recording

### File Structure
```
screen-recorder-app/
├── public/
│   ├── electron.js              # Electron main process
│   ├── record-icon.png          # Menu bar icon
│   └── entitlements.mac.plist   # macOS permissions
├── src/
│   ├── pages/
│   │   └── Recorder/            # Recording UI components
│   ├── App.tsx                  # Main React app
│   └── index.tsx                # React entry point
├── package.json                 # Dependencies and scripts
└── tailwind.config.js           # Tailwind CSS config
```

## Scripts

- `npm start` - Run app in development mode
- `npm run build` - Build React app for production
- `npm run electron-pack` - Package app for macOS
- `npm run electron-pack-dmg` - Create DMG installer
- `npm run react-start` - Start React dev server only
- `npm test` - Run tests

## Roadmap / Future Features

- [ ] Audio recording support (microphone + system audio)
- [ ] Multiple video format options (MP4, MOV)
- [ ] Video quality/resolution settings
- [ ] Keyboard shortcuts for start/stop
- [ ] Recording history and management
- [ ] Annotation tools (draw on screen while recording)
- [ ] Webcam overlay option
- [ ] Auto-upload to cloud storage
- [ ] Windows and Linux support

## Known Limitations

- macOS only (Windows/Linux support planned)
- No audio recording yet (video only)
- WebM format only (MP4 support planned)
- No video editing features
- Maximum recording length depends on available disk space

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or feature requests:
- Open an issue on GitHub
- Check existing issues for solutions
- Include system info and error messages

## Credits

Created with Electron, React, and Tailwind CSS.

Icons and design inspired by modern macOS applications.

## Privacy

This app:
- Does not collect any user data
- Does not send recordings anywhere (all local)
- Requires permissions only for screen recording
- Is completely offline (no internet required)

---

**Note**: This is a local-only application. All recordings are saved to your computer and never uploaded or shared without your explicit action.
