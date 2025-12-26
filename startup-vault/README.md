# Startup Idea Vault

A modern, responsive web application for storing and managing your startup ideas. Built with React.js and featuring a clean, professional UI with dark/light mode support.

## Features

### Core Functionality
- **User Authentication**: Sign up and login with email/password
- **User-Specific Data**: Each user has their own set of ideas
- **Add Ideas**: Create new startup ideas with title, description, and category
- **View Ideas**: Display ideas in a responsive card layout
- **Edit Ideas**: Modify existing ideas
- **Delete Ideas**: Remove ideas you no longer need
- **Search**: Find ideas by title
- **Filter**: Filter ideas by category
- **Persistence**: All data is saved to localStorage per user

### UI/UX Features
- **Responsive Design**: Works on desktop and mobile devices
- **Dark/Light Mode**: Toggle between themes
- **Modern Styling**: Clean, startup-style interface
- **Smooth Animations**: Hover effects and transitions
- **Empty States**: Helpful messages when no ideas exist
- **Category Badges**: Color-coded category indicators

### Categories
- Tech
- Health
- Finance
- Education
- E-commerce
- Social
- Gaming

## Project Structure

```
startup-vault/
├── public/
│   └── index.html          # Main HTML template
├── src/
│   ├── components/
│   │   ├── Navbar.js       # Navigation with search/filter/user info
│   │   ├── IdeaForm.js     # Form for adding/editing ideas
│   │   ├── IdeaCard.js     # Individual idea display
│   │   ├── IdeaList.js     # Grid layout for ideas
│   │   └── Auth.js         # Authentication (login/signup)
│   ├── styles/
│   │   ├── App.css         # Main app and landing page styles
│   │   ├── Navbar.css      # Navigation styling
│   │   ├── IdeaForm.css    # Form styling
│   │   ├── IdeaCard.css    # Card component styling
│   │   ├── IdeaList.css    # List/grid styling
│   │   └── Auth.css        # Authentication styling
│   ├── App.js              # Main application component
│   └── index.js            # React entry point
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd startup-vault
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## Usage

### Getting Started
1. **Sign Up**: Create a new account with your name, email, and password
2. **Login**: Sign in with your existing credentials
3. **Add Ideas**: Click "Add Your First Idea" to get started
4. Fill in the idea title, description, and select a category
5. Click "Add Idea" to save

### Managing Ideas
- **Search**: Use the search bar in the navigation to find ideas by title
- **Filter**: Use the category dropdown to filter ideas by category
- **Edit**: Click the "Edit" button on any idea card to modify it
- **Delete**: Click the "Delete" button to remove an idea
- **Theme**: Toggle between light and dark mode using the theme button
- **Logout**: Click the logout button to sign out and return to login screen

### Data Persistence
All your ideas are automatically saved to your browser's localStorage per user account, so they'll persist between sessions. Each user has their own separate data.

## Technical Details

### React Hooks Used
- `useState`: Managing component state
- `useEffect`: Handling side effects (localStorage operations)

### Key Features Implementation
- **localStorage Integration**: Automatic save/load of user-specific ideas
- **User Authentication**: Simple email/password authentication system
- **Responsive Design**: CSS Grid and Flexbox for layout
- **Component Architecture**: Modular, reusable components
- **State Management**: Centralized state in App component
- **Event Handling**: Form submissions, user interactions

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adding New Categories
Edit the `categories` array in both `Navbar.js` and `IdeaForm.js`:

```javascript
const categories = ['Tech', 'Health', 'Finance', 'Education', 'E-commerce', 'Social', 'Gaming', 'YourNewCategory'];
```

### Modifying Colors
Update the category colors in `IdeaCard.js`:

```javascript
const getCategoryColor = (category) => {
  const colors = {
    Tech: '#3b82f6',
    // Add your custom colors here
  };
  return colors[category] || '#6b7280';
};
```

### Styling Changes
Modify the CSS files in the `src/styles/` directory to customize the appearance.

## Future Enhancements

Potential features to add:
- Export ideas to JSON/CSV
- Import ideas from files
- Idea priority levels
- Tags system
- Collaboration features
- Cloud synchronization
- Advanced search filters
- Idea templates

## License

This project is open source and available under the MIT License.