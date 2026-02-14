# 📐 PlantUML Diagram Generation Setup Guide

## ✅ You Already Have:
1. ✓ **Java 17** - Installed at `C:\Program Files\Microsoft\jdk-17.0.14.7-hotspot\bin\java.exe`
2. ✓ **PlantUML Extension by jebbs** - Installed in VS Code

## 🚀 Quick Start

### 1. Install Graphviz (Optional but Recommended)
Graphviz provides better rendering for complex diagrams.

**Download:**
- Visit: https://graphviz.org/download/
- Download Windows installer: `stable_windows_10_cmake_Release_graphviz-install-xxx-win64.exe`
- Install to default location: `C:\Program Files\Graphviz`

**Add to PATH:**
```powershell
# Run in PowerShell as Administrator
[Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\Program Files\Graphviz\bin", "Machine")
```

**Verify Installation:**
```powershell
dot -version
```

### 2. VS Code PlantUML Extension Settings

Open VS Code Settings (Ctrl+,) and configure:

```json
{
  "plantuml.server": "https://www.plantuml.com/plantuml",
  "plantuml.render": "PlantUMLServer",
  "plantuml.exportOutDir": "diagrams/output",
  "plantuml.exportFormat": "png",
  "plantuml.exportSubFolder": false,
  "plantuml.previewAutoUpdate": true
}
```

**Alternative (Local Rendering):**
```json
{
  "plantuml.render": "Local",
  "plantuml.java": "C:\\Program Files\\Microsoft\\jdk-17.0.14.7-hotspot\\bin\\java.exe"
}
```

## 📝 How to Use

### Method 1: Preview in VS Code
1. Create a `.puml` file (already created in `diagrams/` folder)
2. Open the file in VS Code
3. Press `Alt + D` to preview
4. Or right-click → "Preview Current Diagram"

### Method 2: Export Diagrams
1. Open `.puml` file
2. Press `Ctrl + Shift + P`
3. Type "PlantUML: Export Current Diagram"
4. Choose format: PNG, SVG, PDF

### Method 3: Export All Diagrams
```powershell
# In project root
Ctrl + Shift + P → "PlantUML: Export Workspace Diagrams"
```

## 🎨 Available Commands

| Shortcut | Command |
|----------|---------|
| `Alt + D` | Preview Current Diagram |
| `Ctrl + Shift + V` | Preview in New Window |
| `Ctrl + Shift + P` → Export | Export to PNG/SVG/PDF |

## 📁 Diagram Files Created

All diagrams are in the `diagrams/` folder:
- `class-diagram.puml` - Complete class diagram
- `sequence-roadmap.puml` - Roadmap generation flow
- `sequence-assessment.puml` - Assessment submission flow
- `usecase-diagram.puml` - User interactions
- `component-diagram.puml` - System architecture
- `deployment-diagram.puml` - Cloud infrastructure
- `activity-diagram.puml` - User journey
- `state-diagram.puml` - Course states
- `er-diagram.puml` - Database schema

## 🔧 Troubleshooting

### Preview Not Working?
1. Check Java installation: `java -version`
2. Check extension: Extensions → PlantUML should be enabled
3. Try switching render mode: Settings → PlantUML: Render

### Export Failed?
1. Ensure output directory exists: `diagrams/output/`
2. Check file permissions
3. Try PlantUML Server mode if Local fails

### Graphviz Not Found?
1. Install Graphviz (see above)
2. Add to PATH
3. Restart VS Code

## 📊 For Thesis

### Export High-Quality Images:
```json
{
  "plantuml.exportFormat": "svg",  // Vector graphics for thesis
  "plantuml.exportConcurrency": 3
}
```

### Generate All Diagrams:
1. Open Command Palette (Ctrl + Shift + P)
2. "PlantUML: Export Workspace Diagrams"
3. All diagrams export to `diagrams/output/`
4. Insert into Word/LaTeX

## 🎓 Tips for Thesis

1. **Use SVG** for scalable diagrams in thesis
2. **Use PNG** with high DPI for presentations
3. **Use PDF** for LaTeX documents
4. Always keep `.puml` source files for revisions

## 📚 Resources

- PlantUML Official: https://plantuml.com/
- Language Reference: https://plantuml.com/guide
- VS Code Extension: https://marketplace.visualstudio.com/items?itemName=jebbs.plantuml
- Examples: https://real-world-plantuml.com/

## ⚡ Quick Commands

```powershell
# Preview diagram
Alt + D

# Export current diagram
Ctrl + Shift + P → "PlantUML: Export Current Diagram"

# Export all diagrams
Ctrl + Shift + P → "PlantUML: Export Workspace Diagrams"

# Change export format
Ctrl + Shift + P → "PlantUML: Change Export Format"
```

---

**Your setup is ready! Open any `.puml` file in `diagrams/` folder and press `Alt + D` to preview.**
