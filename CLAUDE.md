# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Language & Communication

**Default Language**: **中文 (Chinese)** - Unless the user specifies otherwise, all interactions should be in Chinese.

## Code Quality Standards

**Critical**: Exercise extreme caution when modifying code. Do not make unauthorized changes or assume you know better than existing implementations. Unauthorized modifications can introduce subtle bugs and break critical functionality.

**Protocol**:
1. Never modify code without explicit user request
2. Preserve existing logic that is already validated and working
3. When fixing issues, focus only on problem-related code
4. Always seek user confirmation before implementing significant changes

## Comment Standards (JSDoc3)

**Required**: Maintain 100% JSDoc3 comment coverage for all code

- ✅ Follow JSDoc3 comment style strictly
- ✅ Focus on "why" and "how", not obvious "what"
- ✅ Use multi-line comments for functions/classes
- ✅ Comment both shaders and logic comprehensively
- ✅ Ensure high cohesion, low coupling (SOLID principles)

## Development Workflow

Follow the five-phase workflow:

1. **Initialization** - Understand project structure and requirements
2. **Requirements Processing** - Analyze and clarify user needs
3. **Development** - Implement with proper documentation, static analysis, and testing
4. **Problem Solving** - Iterate with user feedback, avoid modifying validated logic
5. **Reflection** - Update documentation, record optimizations, improve processes

## Project Overview

This is a **uni-app** project designed for multi-platform deployment (WeChat mini-program, H5, App). It uses **Vue 2** with **uView UI** component library and **Vuex** for state management.

- **Framework**: uni-app (Vue 2)
- **UI Library**: uView UI (imported from both `node_modules/uview-ui` and `uni_modules/uview-ui`)
- **State Management**: Vuex
- **Target Platforms**: WeChat Mini-Program (primary), H5, iOS/Android App
- **WeChat AppID**: wx5d480e15a75c53c9

## Development Commands

Since this is a uni-app project typically developed in HBuilderX, there are no npm scripts defined. Development is done through:

1. **HBuilderX IDE**: Open project in HBuilderX for visual development and debugging
2. **WeChat Developer Tools**: For mini-program testing and debugging
3. **Run in browser**: For H5 platform testing
4. **Run on device**: For App platform testing via HBuilderX

Note: If using CLI mode instead of HBuilderX, you would typically use commands like:
- Development: Run through HBuilderX or `npm run dev:mp-weixin` (if configured)
- Build: Run through HBuilderX or `npm run build:mp-weixin` (if configured)

## Architecture & Key Concepts

### Application Structure

```
├── pages/               # Page components (routes defined in pages.json)
│   ├── index/          # Home page with child components
│   ├── home/           # Vuex demo page
│   ├── my/             # User profile and related pages
│   └── components/     # Shared components (auth, A, B)
├── store/              # Vuex store configuration
│   └── index.js        # State, getters, mutations, actions
├── config/             # Configuration files
│   ├── request.js      # HTTP interceptor configuration
│   └── api.js          # API endpoint definitions
├── static/             # Static assets (images, CSS, JS)
│   ├── css/           # Global styles (commint.css)
│   ├── js/            # Global utilities (comment.js)
│   └── images/        # Image assets
├── uni_modules/        # uni-app plugins and modules
│   └── uview-ui/      # uView UI component library
├── App.vue            # Application entry component
├── main.js            # Application bootstrap
├── pages.json         # Page routing and tab bar configuration
└── manifest.json      # App configuration (appid, permissions, icons)
```

### Entry Point Flow (main.js)

The application initialization follows this sequence:

1. **Vuex Store**: Imported from `store/index.js` and attached to `Vue.prototype.$store`
2. **uView UI**: Imported from `uview-ui` (not `uni_modules/uview-ui`) and registered globally
3. **Auth Component**: Global `<auth>` component registered from `pages/components/auth.vue`
4. **HTTP Configuration**: `config/request.js` is executed with app instance for setting up interceptors
5. **Global Styles**: `static/css/commint.css` imported
6. **Global Mixins**: `static/js/comment.js` provides global methods and data via Vue.use() and Vue.mixin()

### HTTP Request Architecture

**Base Configuration** (config/request.js):
- Uses uView's built-in `uni.$u.http` wrapper
- Base URL: `http://localhost:3000`
- Request interceptor: Adds token from `vm.$store.state.userInfo.token` if `config.custom.auth` is true
- Response interceptor:
  - Success code is `200`
  - Auto-toast on error unless `custom.toast: false`
  - Returns `data.data` or empty object

**API Definitions** (config/api.js):
- Exports named functions for each endpoint
- Example: `postMenu()`, `getMenu()`
- Currently points to `http://localhost:3000/users`

### Global Utilities (static/js/comment.js)

Provides global methods via Vue plugin pattern:
- `navigateTo3(url)`: Navigation with toast notification
- `goto2(url)`: Navigation using uView's route method
- `topJS()`: Demo toast method
- `Aarugmens(x, y, callback)`: Callback pattern example

Also provides mixin data:
- `imggsrc2`: GIF image require path
- `vuecount`: Test string
- `elementTrue`: Test array

### Vuex Store Structure

**State**:
- `count`: Demo counter (initial: 166)
- `todos`: Array of todo items with id, text, done properties

**Actions** (async operations):
- `actionsetNma()`: Shows toast notification
- `login()`: Shows login toast
- `wxappid()`: WeChat login flow - gets code, calls backend login API, stores token
- `authUserInfo()`: WeChat user profile authorization flow

**Important**: Mutations and getters are defined but currently empty.

### WeChat Mini-Program Integration

**Cloud Development**:
- App.vue checks for `wx.cloud` availability on launch
- Cloud init code is commented out but references env `'ynclound-'`

**Login Flow**:
1. `uni.login()` gets WeChat code
2. Backend API called with code and appid
3. Token stored in `uni.getStorageSync("token")`
4. User info committed to Vuex store

**User Authorization**:
1. `uni.getUserProfile()` gets user info
2. Backend auth API called with userinfo from store
3. Authorization state updated in Vuex

### Component Registration

**Global Components**:
- `<auth>`: Registered globally in main.js from `pages/components/auth.vue`

**uView UI Components**:
- Auto-imported via easycom pattern: `^u-(.*)` maps to `uview-ui/components/u-$1/u-$1.vue`
- Can use any uView component (e.g., `<u-button>`, `<u-tag>`, `<u-swiper>`) without manual import

### Page Configuration (pages.json)

**Tab Bar** (3 tabs):
1. Home (`pages/index/index`) - "首页"
2. Vuex Demo (`pages/home/index`) - "VUEX 方法"
3. My Profile (`pages/my/index`) - "我的"

**Navigation Bar**:
- Global: Yellow background (`#ffd300`), title "飞猪旅游"
- Per-page titles defined in pages.json

**Routing**:
- First page in array is launch page: `pages/index/index`
- Other pages: home/index, my/index, my/about, my/abcd, my/qwr

## Important Notes

### uView UI Import
The project has two uView UI imports configured:
- **Active**: `uview-ui` (from node_modules) in pages.json easycom and main.js
- **Commented**: `uni_modules/uview-ui` (alternative location)
- Use the active `uview-ui` import path when referencing components

### Vue Version
This project uses **Vue 2** (`vueVersion: "2"` in manifest.json). Do not use Vue 3 Composition API syntax.

### Platform Conditional Compilation
uni-app uses conditional compilation via comments:
- `// #ifndef VUE3` / `// #endif` - Code for non-Vue3
- `// #ifdef VUE3` / `// #endif` - Code for Vue3
- Similar patterns for platform-specific code (MP-WEIXIN, H5, APP-PLUS, etc.)

### WeChat Mini-Program Specifics
- AppID: `wx5d480e15a75c53c9`
- URL check enabled, ES6 enabled, minification enabled
- Permission configuration is empty but can be extended

### Build Configuration
- `vue.config.js` transpiles `uview-ui` for compatibility
- `transformPx: false` in manifest.json - do not auto-convert px units

## Team Agent System (Cursor IDE)

This project has a structured agent-based workflow system configured in `.cursor/rules/智能体.mdc`:

**Available Agents**:
- **@产品** (Product Manager) - Requirements analysis, outputs PRD documentation
- **@设计** (Designer) - Design strategy and specifications
- **@开发** (Developer) - Code implementation and frontend delivery
- **@测试** (Test Engineer) - Quality assurance and testing

**Workflow**: User Idea → Requirements Analysis (PRD.md) → UI/UX Design (DESIGN_SPEC.md) → Frontend Development (Complete Project)

**Note**: These agents reference prompt files in `.claude/prompts/` directory (product_manager.md, designer.md, developer.md, software_tester.md). While these are Cursor IDE specific, the workflow provides valuable context for understanding the project's development process.

## Common Development Scenarios

### Code Analysis
- Understand project structure before making changes
- Review existing patterns and conventions
- Use symbols overview to map dependencies

### Bug Fixing
1. Analyze the problem thoroughly
2. Locate relevant code (search for patterns)
3. Analyze impact on related symbols
4. Seek user confirmation before modifications
5. Apply precise fixes only to affected areas
6. Verify with testing

### New Feature Development
1. Decompose requirements clearly
2. Analyze existing codebase structure
3. Plan implementation steps
4. Seek user approval before development
5. Create components with proper JSDoc comments
6. Perform quality checks and testing

### Performance Optimization
1. Establish baseline measurements
2. Identify bottlenecks through analysis
3. Optimize code and build configuration
4. Verify improvements with performance tests
