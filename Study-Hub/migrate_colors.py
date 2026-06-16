"""
Color migration script: replaces hardcoded hex strings with COLORS.xxx theme variables.
Run from repo root: python migrate_colors.py
"""
import os
import re

SRC = r"c:\FYP final\fyp002\Study-Hub\src"

# ── Color → variable name map ──────────────────────────────────────────────
COLOR_MAP = {
    # Brand
    '#4E8D9C': 'COLORS.primary',
    '#3d7d8a': 'COLORS.primaryDark',
    '#3D7D8A': 'COLORS.primaryDark',
    '#2d6070': 'COLORS.primaryDeeper',
    '#2D6070': 'COLORS.primaryDeeper',
    '#C5E8ED': 'COLORS.primaryLight',
    '#C0DCE6': 'COLORS.primaryPale',
    '#7ECAD8': 'COLORS.primaryMid',
    '#1A4F5C': 'COLORS.primaryDeep2',
    '#3A6B78': 'COLORS.accentDark',
    # Background/surface
    '#EEF2F5': 'COLORS.background',
    '#F5F8FA': 'COLORS.surfaceAlt',
    '#FAFAFA': 'COLORS.surfaceMuted',
    '#1E1E1E': 'COLORS.surfaceDark',
    '#282534': 'COLORS.surfaceDeep',
    '#F0F4F7': 'COLORS.surfaceBlue',
    '#F0F4F8': 'COLORS.surfaceBlue',
    '#F2F2F2': 'COLORS.surfaceLight',
    # Text
    '#1e293b': 'COLORS.textDark',
    '#1E293B': 'COLORS.textDark',
    '#000000': 'COLORS.textPrimary',
    '#555555': 'COLORS.textSecondary',
    '#79869F': 'COLORS.textMuted',
    '#969AA8': 'COLORS.textSubtle',
    '#64748b': 'COLORS.textGray',
    '#64748B': 'COLORS.textGray',
    '#888888': 'COLORS.textLight',
    '#AAAAAA': 'COLORS.textPlaceholder',
    '#212121': 'COLORS.textAlmostBlack',
    '#2A2A2A': 'COLORS.textDeep',
    '#111111': 'COLORS.textBlackest',
    # Border
    '#CCCCCC': 'COLORS.borderLight',
    '#E0E0E0': 'COLORS.borderMedium',
    '#e2e8f0': 'COLORS.borderStrong',
    '#E2E8F0': 'COLORS.borderStrong',
    '#A8D5DB': 'COLORS.borderTeal',
    # Icon
    '#05375a': 'COLORS.iconDark',
    '#05375A': 'COLORS.iconDark',
    # Status
    '#ef4444': 'COLORS.error',
    '#EF4444': 'COLORS.error',
    '#C62828': 'COLORS.errorDark',
    '#4CAF50': 'COLORS.success',
    '#2E7D32': 'COLORS.successDark',
    '#FDCC0D': 'COLORS.warning',
    '#FE8C00': 'COLORS.orange',
    '#00B4D8': 'COLORS.cyan',
    '#10B981': 'COLORS.emerald',
    '#F87171': 'COLORS.errorLight',
    # Neutrals
    '#F5F5F5': 'COLORS.gray100',
    '#F0F0F0': 'COLORS.gray200',
    '#EEEEEE': 'COLORS.gray300',
    '#E1E1E1': 'COLORS.gray400',
    '#A3A3A3': 'COLORS.gray500',
    '#666666': 'COLORS.gray600',
    '#454545': 'COLORS.gray700',
    '#333333': 'COLORS.gray800',
    '#222222': 'COLORS.gray900',
    '#6B7280': 'COLORS.grayBlue',
    '#BFBFBF': 'COLORS.grayMid',
    # Navy
    '#022150': 'COLORS.navyDeep',
    '#3E5C89': 'COLORS.navyMid',
    '#0066cc': 'COLORS.linkBlue',
    '#0066CC': 'COLORS.linkBlue',
    # Toggle
    '#4db6ac': 'COLORS.toggleTeal',
    '#4DB6AC': 'COLORS.toggleTeal',
    '#00695c': 'COLORS.toggleTealDark',
    '#00695C': 'COLORS.toggleTealDark',
    '#767577': 'COLORS.toggleGray',
    '#f4f3f4': 'COLORS.toggleTrackFalse',
    '#F4F3F4': 'COLORS.toggleTrackFalse',
    # Overlays
    'rgba(255,255,255,0.25)': 'COLORS.overlayLight',
    'rgba(255,255,255,0.4)': 'COLORS.overlayBorder',
    'rgba(255,255,255,0.85)': 'COLORS.overlayWhite85',
    'rgba(255,255,255,0.7)': 'COLORS.overlayWhite70',
    'rgba(0,0,0,0.5)': 'COLORS.overlayDark',
    'rgba(0, 0, 0, 0.5)': 'COLORS.overlayDark',
    'rgba(0,0,0,0.45)': 'COLORS.overlayDark45',
    # White/black (will be handled per context below)
}

# Hex shorthands → full (normalize before lookup)
SHORTHAND = {
    '#fff': '#FFFFFF',
    '#FFF': '#FFFFFF',
    '#000': '#000000',
    '#ccc': '#CCCCCC',
    '#333': '#333333',
}

# White and Black need context-aware mapping
# '#FFFFFF'/'#FFF' used as text color → COLORS.textWhite, as bg → COLORS.surface
# '#000000'/'#000' as text/icon → COLORS.textPrimary (always)

# These files must be SKIPPED entirely (theme definitions or already fully done)
SKIP_FILES = {
    'colors.js',
}

# Files with local COLORS stub — use THEME prefix instead
# (already have `{ COLORS as THEME }` import)
STUB_FILES = {
    'OnboardingScreen.js',
    'Signup.js',
}

# Determine import path relative to file location
def import_path(filepath):
    rel = os.path.relpath(filepath, SRC)
    depth = len(rel.split(os.sep)) - 1  # number of dirs below src
    prefix = '../' * depth
    return f"'{prefix}theme/colors'"

def get_import_line(filepath):
    # If in a STUB_FILES, we already handle separately
    return f"import {{ COLORS }} from {import_path(filepath)};"

def already_imported(content):
    return 'theme/colors' in content

def apply_named_color_replacements(content):
    """Replace named CSS colors used in style props."""
    # color: 'black' / backgroundColor: 'black' → textPrimary
    content = re.sub(r"(:\s*)'black'", r"\1COLORS.textPrimary", content)
    content = re.sub(r'(:\s*)"black"', r'\1COLORS.textPrimary', content)
    # color: 'white' → textWhite (text context)
    content = re.sub(r"(color:\s*)'white'", r"\1COLORS.textWhite", content)
    content = re.sub(r'(color:\s*)"white"', r'\1COLORS.textWhite', content)
    # backgroundColor: 'white' → surface
    content = re.sub(r"(backgroundColor:\s*)'white'", r"\1COLORS.surface", content)
    content = re.sub(r'(backgroundColor:\s*)"white"', r'\1COLORS.surface', content)
    # color: 'gray' / color: 'grey' → textLight
    content = re.sub(r"(color:\s*)'gr[ae]y'", r"\1COLORS.textLight", content)
    return content

def apply_hex_replacements(content, use_theme_prefix=False):
    prefix = 'THEME' if use_theme_prefix else 'COLORS'

    # Normalize shorthands first (only in quoted contexts)
    for short, full in SHORTHAND.items():
        # single-quoted
        content = content.replace(f"'{short}'", f"'{full}'")
        # double-quoted JSX attribute values like ="#fff"
        content = content.replace(f'="{short}"', f'="{full}"')

    # Now handle #FFFFFF (white) context-aware replacement
    # In StyleSheet: color: '#FFFFFF' → textWhite, else → surface
    content = re.sub(
        r"(color:\s*)'#FFFFFF'",
        lambda m: m.group().replace("'#FFFFFF'", f"{prefix}.textWhite"),
        content
    )
    content = re.sub(
        r"((?:backgroundColor|borderColor|shadowColor|tintColor|fill|stroke):\s*)'#FFFFFF'",
        lambda m: m.group().replace("'#FFFFFF'", f"{prefix}.surface"),
        content
    )
    # JSX double-quoted: color="#FFFFFF" → textWhite
    content = re.sub(r'color="#FFFFFF"', f'color={{{prefix}.textWhite}}', content)
    # Any remaining '#FFFFFF' in style context → surface
    content = content.replace("'#FFFFFF'", f"{prefix}.surface")
    # Double-quoted leftover: ="#FFFFFF" → ={COLORS.surface}
    content = re.sub(r'="#FFFFFF"', f'={{{prefix}.surface}}', content)

    # Apply all other hex replacements
    for hex_val, var_name in COLOR_MAP.items():
        if '#FFFFFF' in hex_val or '#ffffff' in hex_val:
            continue  # already handled above
        var = var_name.replace('COLORS', prefix)
        # Single-quoted in StyleSheet: '#4E8D9C' → COLORS.primary
        content = content.replace(f"'{hex_val}'", var)
        # Double-quoted JSX attribute: ="#4E8D9C" → ={COLORS.primary}
        content = content.replace(f'="{hex_val}"', f'={{{var}}}')
        # In {}: {'#4E8D9C'} → {COLORS.primary}
        content = content.replace(f"{{'{hex_val}'}}", f'{{{var}}}')

    return content

def add_import(content, import_line):
    """Insert import after the last import line."""
    lines = content.split('\n')
    last_import = -1
    for i, line in enumerate(lines):
        if line.strip().startswith('import '):
            last_import = i
    if last_import >= 0:
        lines.insert(last_import + 1, import_line)
    else:
        lines.insert(0, import_line)
    return '\n'.join(lines)

def process_file(filepath):
    basename = os.path.basename(filepath)
    if basename in SKIP_FILES:
        return

    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    use_theme = basename in STUB_FILES
    prefix = 'THEME' if use_theme else 'COLORS'

    # Add import if not present
    if not already_imported(content):
        imp = get_import_line(filepath)
        if use_theme:
            imp = imp.replace('{ COLORS }', '{ COLORS as THEME }')
        content = add_import(content, imp)
    elif use_theme and '{ COLORS as THEME }' not in content and '{ COLORS }' in content:
        # Already has COLORS import but file needs THEME prefix — skip hex replacement
        # (already done manually)
        pass

    content = apply_named_color_replacements(content)
    content = apply_hex_replacements(content, use_theme_prefix=use_theme)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"  OK {os.path.relpath(filepath, SRC)}")

def main():
    print("Migrating color variables...\n")
    for root, dirs, files in os.walk(SRC):
        # Skip assets directory
        dirs[:] = [d for d in dirs if d not in ['assets', '__pycache__', 'node_modules']]
        for fname in files:
            if fname.endswith('.js'):
                process_file(os.path.join(root, fname))
    print("\nDone.")

if __name__ == '__main__':
    main()
