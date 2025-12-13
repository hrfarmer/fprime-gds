# F Prime GDS React Frontend

This directory contains the source code for the F Prime GDS web frontend, built with React, TypeScript, and modern web technologies.

## 🚀 For End Users

If you installed `fprime-gds` via pip, you **don't need this directory**. The pre-built frontend is already included in the Python package at `fprime_gds/flask/static/` and will work out of the box.

## 🛠️ For Developers

If you want to modify or contribute to the frontend, you need to clone the repository and work in this directory.

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+ with fprime-gds installed in development mode

### Development Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   This starts a development server at `http://localhost:5173` with:
   - Hot module reloading
   - API proxy to Flask backend (assumed at `http://localhost:5000`)

3. **Start Flask backend** (in another terminal):
   ```bash
   fprime-gds
   ```

### Building for Production

To build the frontend and update the Python package:

```bash
npm run build
```

This compiles the React app and outputs to `../src/fprime_gds/flask/static/`, which is included in the Python package.

## 📁 Project Structure

```
frontend/
├── src/
│   ├── api/              # API client layer
│   ├── components/       # Reusable UI components
│   │   └── ui/          # shadcn/ui components
│   ├── hooks/           # Custom React hooks (TanStack Query)
│   ├── pages/           # Route pages
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── public/              # Static assets
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── package.json         # Dependencies
```

## 🔧 Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite 7** - Build tool and dev server
- **React Router 7** - Client-side routing
- **TanStack Query** - Server state management
- **Tailwind CSS 4** - Utility-first CSS
- **shadcn/ui** - Component library
- **Radix UI** - Accessible component primitives

## 📄 Available Pages

- `/` - Dashboard with overview and statistics
- `/commanding` - Send commands to the spacecraft
- `/channels` - View telemetry channels
- `/events` - View event log
- `/uplink` - Upload files to spacecraft
- `/downlink` - Download files from spacecraft
- `/logs` - View GDS log files

## 🔌 API Integration

The frontend communicates with the Flask backend via REST APIs. The API client is in `src/api/client.ts` and uses TanStack Query hooks in `src/hooks/useApi.ts` for data fetching with automatic polling (1 second interval for real-time updates).

### Available API Endpoints

- `/dictionary/commands` - Get command dictionary
- `/dictionary/events` - Get event dictionary
- `/dictionary/channels` - Get channel dictionary
- `/commands` - Get/send commands
- `/events` - Get events
- `/channels` - Get channels
- `/upload/*` - File upload
- `/download/*` - File download
- `/stats` - Get statistics
- `/logdata` - Get log files

## 🎨 Styling

The app uses Tailwind CSS with a custom theme configured in `tailwind.config.js`. CSS variables are defined in `src/index.css` for easy theming.

To modify the theme colors, edit the CSS variables in `src/index.css`:
```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... more variables ... */
}
```

## 🧪 Development Tips

1. **Hot reload**: Changes to React components update instantly
2. **Type checking**: Run `npm run build` to check for TypeScript errors
3. **API proxy**: Configured in `vite.config.ts` to proxy `/commands`, `/events`, etc. to `http://localhost:5000`
4. **React Query Devtools**: Available in development mode (bottom-left corner)

## 📦 Package Integration

When you run `npm run build`:
1. TypeScript is compiled and type-checked
2. Vite bundles the app with optimizations
3. Output goes to `../src/fprime_gds/flask/static/`
4. Flask serves this as the web UI

The built files are tracked by git and automatically included in the Python package by `setuptools_scm`.

## 🤝 Contributing

When modifying the frontend:
1. Make your changes in this directory
2. Test with `npm run dev`
3. Build with `npm run build`
4. Commit both source changes and built files
5. The built files in `src/fprime_gds/flask/static/` must be committed!

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TanStack Query Documentation](https://tanstack.com/query)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)
