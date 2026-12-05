
// ALL editable content lives here. Photos: replace files in public/images/ (same names).
// Video: YouTube video ID is used in FinalVideo.jsx.

export const content = {
  imageFolder: 'images/',
  video: 'bvSFF1BNDb4',

  welcome: {
    heading: 'This is me...',
    subheading: 'Hopefully, no introduction is needed.',
    image: 'img9.jpg',
    caption: 'the one and only',
    button: "Let's Begin →",
  },

  gallery: {
    heading: 'HAPPIEST BIRTHDAYYYY!',
    subtitle: 'To my Crunchy puris filled with spicy, tangy water..',
    // img1–img8; edit captions freely
    photos: [
      { image: 'img1.jpg', caption: 'Spicy' },
      { image: 'img2.jpg', caption: 'chaos' },
      { image: 'img3.jpg', caption: 'smiles' },
      { image: 'img4.jpg', caption: 'jolly' },
      { image: 'img5.jpg', caption: 'Suraj ki roshni' },
      { image: 'img6.jpg', caption: 'Atrangi' },
      { image: 'img7.jpg', caption: 'chashmish' },
      { image: 'img8.jpg', caption: 'unglibaz' },
    ],
    message: 'Wishing you a year as warm and ridiculous as you are.',
    button: 'Next →',
  },

  // Add, remove or reorder memories freely.
  memories: [
    {
      chapter: 'The First Meeting',
      date: '17 November 2025',
      text: 'Well, it was 17th November 2025 when we met eachother for the very first time at Shadi Ghar for dwawing this(idk what we call it).',
      image: 'img10.jpg',
      caption: 'Shadi Ghar, day one',
      button: 'Next →',
    },
    {
      chapter: 'The Golgappe Incident',
      date: '10 December 2025',
      text: 'Remember when you bought me golgappe at gopi juice. A small moment, but somehow one of those memories that stayed.',
      image: 'img11.jpg',
      caption: 'the golgappe moment',
      button: 'Next →',
    },
    {
      chapter: 'Teekhe & Meethe Golgappe',
      date: '',
      text: "And that's how we got our iconic nicknames... Teekhe and Meethe Golgappe. Honestly, who even comes up with these names?",
      image: 'img12.jpg',
      caption: 'teekhe & meethe',
      button: 'Next →',
    },
    {
      chapter: 'The Jhagde',
      date: '',
      text: "From the smallest arguments to the most unnecessary debates... I don't think we have ever run out of reasons to fight.",
      image: 'img3.jpg',
      caption: 'round 1,000',
      button: 'Next →',
    },
    {
      chapter: 'Still Friends',
      date: '',
      text: "Despite all the arguments, disagreements and madness, we're still friends. And honestly, that's what makes this friendship special.",
      image: 'img4.jpg',
      caption: 'still here',
      button: 'Next →',
    },
  ],

  fakeEnding: {
    heading: 'Thank you for cooperating till here!',
    text: "That's all I had planned for you. Hope you enjoyed this little journey.",
    button: 'End the Experience →',
  },

  finalVideo: {
    unmuteLabel: 'Play the surprise ❤️',
  },
};
