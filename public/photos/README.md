Put real photos here (JPG or PNG, about 1200 px on the long side is plenty).
Then open lib/content.ts and add `photo: '/photos/<file name>'` to the matching slot,
for example: portrait: { label: 'Your portrait', scene: 'portrait', photo: '/photos/portrait.jpg' }
Slots without a photo show the green demo image.
