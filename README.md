# 💕 Romantic Sudoku Game 💕

A personalized web-based Sudoku game built with Next.js 14 for someone special.

## Features

- 🔐 **Simple Login**: Hardcoded authentication (no signup required)
- 🎲 **Deterministic Puzzles**: Infinite Sudoku levels without random numbers
- 💖 **Custom Messages**: Romantic messages after each puzzle completion
- 🎨 **Beautiful UI**: Personalized romantic theme with gradients and animations
- 📱 **Responsive**: Works on desktop, tablet, and mobile devices
- 💾 **Progress Tracking**: Automatically saves your current level

## Customization

### 1. Login Credentials

Edit `app/page.tsx` to set your custom login credentials:

```typescript
const VALID_USERNAME = 'mylove'; // Change this
const VALID_PASSWORD = 'iloveyou'; // Change this
```

### 2. Romantic Messages

Edit `lib/messages.ts` to add your own personalized messages that appear after each puzzle completion. Each message has a title and message:

```typescript
{
  title: "Your Title! 🌟",
  message: "Your personalized romantic message here...",
}
```

### 3. Colors and Theme

Edit `tailwind.config.ts` to customize the romantic color palette:

```typescript
romantic: {
  50: '#fdf2f8',  // Lightest pink
  // ... customize other shades
  900: '#831843', // Darkest pink
}
```

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Login**:
   Use the credentials you set in `app/page.tsx`

5. **Play**:
   Enjoy infinite Sudoku puzzles with romantic messages!

## How It Works

### Deterministic Puzzle Generation

The game uses a **seed-based random number generator** instead of `Math.random()`. Each level uses a unique seed (1000 + level number), ensuring:
- Same level always generates the same puzzle
- Completely deterministic and reproducible
- No randomness involved
- Infinite unique puzzles as levels increase

### Game Flow

1. User logs in with credentials
2. Puzzle is generated based on current level
3. User solves the Sudoku puzzle
4. Upon completion, a romantic message appears
5. User proceeds to next level
6. Progress is saved automatically

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling and responsive design
- **Deterministic Algorithm** - Seed-based Sudoku generation

## Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── page.tsx          # Login page
│   ├── game/
│   │   └── page.tsx      # Main game interface
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   └── CompletionModal.tsx  # Success modal with messages
├── lib/
│   ├── sudoku.ts         # Puzzle generation logic
│   └── messages.ts       # Romantic messages
└── tailwind.config.ts    # Theme configuration
```

## Tips for Customization

1. **Add More Messages**: The messages cycle through the array in `lib/messages.ts`
2. **Adjust Difficulty**: Modify the `difficulties` array in `lib/sudoku.ts`
3. **Change Styling**: Update Tailwind classes throughout the components
4. **Add Features**: Consider adding hints, timer, or scoring system

## Made with ❤️

This project was created as a personalized gift. Feel free to customize it for your own special someone!
