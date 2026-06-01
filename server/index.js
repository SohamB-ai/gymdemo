import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory logs for inquiries & subscriptions
const inquiries = [];
const subscriptions = [];

// API routes
app.get('/api/classes', (req, res) => {
  res.json([
    {
      id: 'hiit',
      title: 'LIMITLESS HIIT',
      tag: 'High Intensity',
      duration: '45 MIN',
      description: 'Explosive anaerobic circuits designed to peak your heart rate and torch calories long after you leave.',
      intensity: 'High',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHoB0FpYRqgeDD6yihreufyT9Eph9GQbG5AbUMoDm6Hy26T7K2x9YMdGIq7PSBBvUB7N9bQYo8HDohSFpFeTzYJ3qlCMVpK_37IkKTHgEq1IB8Lp5BiTJ-1Ko-9Yxirj3j1jLFedlRn_TtD2gODtWGTlyWMakT1AoSjaTyO-zSoa2rZA_6BXwc31WuVIUbUnYc_nf413BK3X5t45ELPCJW7hthn4pD-FIXoks88KFQR31vedrnnfA2K8eydThqV2rJxO4EwZhyKHSh'
    },
    {
      id: 'yoga',
      title: 'ZENITH FLOW',
      tag: 'Low Intensity',
      duration: '50 MIN',
      description: 'Dynamic mobility and mindfulness for recovery and strength.',
      intensity: 'Low',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4iDi6cKgUEUrqxIsWqI_uhFytaKl4Acxs-i8vxJypM3_5P3OEroOCdF3De_efOnjR5McuYoTVd2llBcVEksiDedOcIjlGIAU0hWjAe_mlYYKXGbMhOTzUgZPWh0dp3636MpjSaYbxLeKjgPD6j8ejr7gzZfL14F3jxyB3x2wQrC9mTbFsdLcHOjB9ezT7r-iyxBq7FVhArwEWN6lruVCI7i4nU1alEJAEGmP6dreKtsadHD0xRQD6qXUV5TDdTKrQRryrC8iYTOqA'
    },
    {
      id: 'powerlifting',
      title: 'IRON CORE',
      tag: 'Extreme Intensity',
      duration: '60 MIN',
      description: 'Technical heavy lifting focused on the big three movements.',
      intensity: 'Extreme',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvPr0K0by04ip7Rx-Qhz3HMduryskpt_oIq9BhMehpJvU3zDXa3qj4L1bBDYd310Loki0ApLo0BeVcRVaAVgNreNF1tn56exUa0AO1WRQtzuEyp4IFbLzisxDWmVcOezBxpaN29MApskr7w064Tp2m-Q6CcFAiUKHnwTUPeTSbPOW8kVX1ZA2Q-1GCMqsywM0PeIJ6D31VOKo6thAW6u3XaT6ubVCQ76BQ6DDgbf7T8r8OL6qXVlYHYrP-Opl0hkDdNFw8GgBCOPDH'
    },
    {
      id: 'cardio',
      title: 'VELOCITY RIDE',
      tag: 'Moderate Intensity',
      duration: '60 MIN',
      description: 'Rhythm-based cycling that blends endurance training with pure adrenaline.',
      intensity: 'Moderate',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgTGrhMBTIhuO18g-MKmfRAf5xarK7Q0GpJhlRGLgOoQxCXRevJ2iwuSXnG_5rYd7q2fwtI3zXFALh3wL9YQ9zwA5iRMMfYzDpkbHqkjWM4T4R4O1VQ7VPsS-bdqXKBJPF5ogElzMxRvA84tpfRxErwsDMPFDV2OG-rMIVcD1Ok_V0OeB8c5hnav8E2Ue2Z8uEyhGFOgACy9dzWptc-1v6Pn2wB69ZyyYBL-TrrmM_V4WPNnve2bxEPkWLbeNpkLdzJHso4agmBfqX'
    }
  ]);
});

app.get('/api/plans', (req, res) => {
  res.json([
    {
      name: 'Basic',
      price: '29',
      tag: 'Entry Level',
      benefits: ['Unlimited Gym Access', 'Locker Room Access', 'Standard Equipment']
    },
    {
      name: 'Pro',
      price: '59',
      tag: 'Most Popular',
      popular: true,
      benefits: ['All Basic Benefits', 'Towel Service', 'Group Fitness Classes', 'Nutrition Consultation']
    },
    {
      name: 'Elite',
      price: '99',
      tag: 'Premium Choice',
      benefits: ['All Pro Benefits', '4 Personal Training Sessions', 'Recovery Zone & Sauna', 'Guest Passes (2/mo)']
    }
  ]);
});

app.post('/api/inquiry', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }
  const entry = { id: inquiries.length + 1, name, email, subject, message, date: new Date() };
  inquiries.push(entry);
  console.log('Received inquiry:', entry);
  res.json({ success: true, message: 'Inquiry received successfully!' });
});

app.post('/api/subscribe', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }
  const entry = { id: subscriptions.length + 1, email, date: new Date() };
  subscriptions.push(entry);
  console.log('New subscriber:', entry);
  res.json({ success: true, message: 'Subscribed successfully!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
