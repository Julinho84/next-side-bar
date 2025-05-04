module.exports = {
    content: [
      "./src/**/*.{js,ts,jsx,tsx}", // Adjust paths to match your project structure
      "./components.json",
    ],
    theme: {
      extend: {
        screens: {
           'xs': '480px',
           '3xl': '1920px', // Custom breakpoint for extra-large screens
        },
      },
    },
    variants: {
      extend: {
        backgroundColor: ['hover', 'focus', 'active'], // Add variants for background color
        textColor: ['hover', 'focus', 'group-hover'], // Add variants for text color
        borderWidth: ['hover', 'focus'], // Add variants for border width
        display: ['group-hover'], // Add variants for display
        opacity: ['hover', 'focus'], // Add variants for opacity
      },
    },
    plugins: [],
  };