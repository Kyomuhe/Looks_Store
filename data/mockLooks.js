import look1 from '../assets/images/look1.png';
import look2 from '../assets/images/look2.png';
import look3 from '../assets/images/look3.png';
import look4 from '../assets/images/look4.png';

// Temporary in-memory seed data. Shaped the way an API response for
// "my looks" eventually will be, so swapping this for a real fetch later
// means changing useLooksStore only, not any screen.
const mockLooks = [
  { id: '1', source: look1, title: 'Casual Chic', date: '2024-06-10', collectionId: 'casual' },
  { id: '2', source: look2, title: 'Summer Vibes', date: '2024-06-08', collectionId: 'casual' },
  { id: '3', source: look3, title: 'Office Ready', date: '2024-06-05', collectionId: 'boss-mode' },
  { id: '4', source: look4, title: 'Evening Glow', date: '2024-06-03', collectionId: 'date-night' },
  { id: '5', source: look1, title: 'Weekend Brunch', date: '2024-06-10', collectionId: 'casual' },
  { id: '6', source: look2, title: 'Power Meeting', date: '2024-06-10', collectionId: 'boss-mode' },
  { id: '7', source: look3, title: 'Coffee Run', date: '2024-06-10', collectionId: 'casual' },
  { id: '8', source: look4, title: 'Board Room', date: '2024-06-10', collectionId: 'boss-mode' },
  { id: '9', source: look1, title: 'Gallery Opening', date: '2024-06-10', collectionId: 'date-night' },
  { id: '10', source: look2, title: 'Client Pitch', date: '2024-06-10', collectionId: 'boss-mode' },
  { id: '11', source: look1, title: 'Sunday Stroll', date: '2024-07-08', collectionId: 'casual' },
  { id: '12', source: look2, title: 'Dinner Date', date: '2024-07-08', collectionId: 'date-night' },
  { id: '13', source: look3, title: 'Interview Ready', date: '2024-07-08', collectionId: 'boss-mode' },
  { id: '14', source: look4, title: 'Park Day', date: '2024-07-08', collectionId: 'casual' },
  { id: '15', source: look1, title: 'Rooftop Night', date: '2024-07-08', collectionId: 'date-night' },
  { id: '16', source: look2, title: 'Errands', date: '2024-07-08', collectionId: 'casual' },
  { id: '17', source: look3, title: 'Presentation Day', date: '2024-07-08', collectionId: 'boss-mode' },
];

export default mockLooks;
