// Hotspots shown on the 3D scene. Edit the text freely; the page builds the markers from this list.
//   position: where the marker sits, in metres (x y z) in the model's own coordinates
//   normal:   which way the marker faces (0 1 0 = straight up); leave as is if unsure
//   To find a new position: open the page with ?edit at the end of the link (for example
//   http://localhost:8080/?edit), tap the model, and copy the position it shows.
export const hotspots = [
  {
    title: 'Head wound',
    position: '-0.02 0.37 -0.42',
    normal: '0 1 0',
    text: 'Open wound on the right side of the forehead with blood around it.',
    ask: 'Is this an entry wound, an exit wound or blunt force? Look at the edges and the blood flow direction.',
  },
  {
    title: 'Chest wounds',
    position: '-0.04 0.23 -0.18',
    normal: '0 1 0',
    text: 'Several bloodstains across the chest and shoulders.',
    ask: 'Count the wounds. Do they match the number of shots or blows the scene suggests?',
  },
  {
    title: 'Body position',
    position: '-0.05 0.14 0.17',
    normal: '0 1 0',
    text: 'The victim lies face up across a bean bag with the arms by the sides.',
    ask: 'Does the posture look natural for a fall, or could the body have been moved?',
  },
  {
    title: 'Handgun',
    position: '-0.53 -0.12 0.29',
    normal: '0 1 0',
    text: 'A semi-automatic pistol on the floor near the victim’s right hand.',
    ask: 'Photograph it in place before moving it. Check for fingerprints, the magazine and a round in the chamber.',
  },
  {
    title: 'Beer cans',
    position: '0.40 0.04 -0.32',
    normal: '0 1 0',
    text: 'One crushed and one intact beer can on the victim’s left.',
    ask: 'Swab for DNA and fingerprints. How many people were drinking?',
  },
  {
    title: 'Waste bin',
    position: '-0.54 0.15 -0.34',
    normal: '0 1 0',
    text: 'A waste basket with a used condom and its wrapper inside.',
    ask: 'Collect for DNA. This may show who else was in the room and when.',
  },
  {
    title: 'Torn photographs',
    position: '-0.54 -0.13 0.03',
    normal: '0 1 0',
    text: 'Pieces of a torn photograph scattered on the floor.',
    ask: 'Reassemble the pieces. Who is in the photo, and does it point to a motive?',
  },
  {
    title: 'Framed photograph',
    position: '0.39 -0.13 0.09',
    normal: '0 1 0',
    text: 'A framed photo lying face up on the floor.',
    ask: 'Was it knocked over in a struggle or placed there? Check the glass for prints.',
  },
  {
    title: 'Blood on the floor',
    position: '0.33 -0.14 -0.15',
    normal: '0 1 0',
    text: 'Blood spatter on the floor to the right of the body, with more on the left side.',
    ask: 'Study the shape of the stains to work out direction and where the victim was when injured.',
  },
];
