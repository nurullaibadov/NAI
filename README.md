# NAI - Your Intelligent Assistant (2026 Edition)

NAI is a futuristic, premium AI assistant built with Next.js, TypeScript, and the latest Gemini 2.5 models. It features a modern glassmorphism UI, robust chat history, and seamless theme management.

![NAI Preview](https://via.placeholder.com/1200x600?text=NAI+AI+Assistant+Preview)

## ✨ Features

- **Advanced Chat Interface**: Modern, responsive UI with glassmorphism effects.
- **Gemini 2.5 Integration**: Powered by the latest stable models (`gemini-2.5-flash`).
- **Persistent History**: Saves your conversations locally using Zustand.
- **Markdown & Syntax Highlighting**: Clean rendering of code, tables, and lists.
- **Premium Design System**: Dark, Light, and System theme support with a refined icon switcher.
- **Security-First Architecture**: API keys are handled securely via environment variables and backend routes.

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ 
- npm or yarn
- A Gemini API Key from [Google AI Studio](https://aistudio.google.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/nai.git
   cd nai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Rename `.env.example` to `.env.local`
   - Add your Gemini API key:
     ```env
     NEXT_PUBLIC_GEMINI_API_KEY=your_actual_api_key_here
     ```

4. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔒 Security Note

**NEVER** commit your `.env.local` file to GitHub. This project is pre-configured with a `.gitignore` that excludes `.env` files to keep your API keys safe. If you accidentally expose your API key, rotate it immediately in the Google AI Studio.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📄 License

This project is licensed under the MIT License.
