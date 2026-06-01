import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function App() {
  // State for Classes
  const [classes, setClasses] = useState([]);
  const [classFilter, setClassFilter] = useState('All');
  const [classSearch, setClassSearch] = useState('');

  // State for Plans
  const [plans, setPlans] = useState([]);
  const [activeFaq, setActiveFaq] = useState(null);

  // State for Contact Inquiry
  const [contactStatus, setContactStatus] = useState('idle');

  useEffect(() => {
    fetch('http://localhost:5000/api/classes')
      .then((res) => res.json())
      .then((data) => setClasses(data))
      .catch((err) => console.error(err));

    fetch('http://localhost:5000/api/plans')
      .then((res) => res.json())
      .then((data) => setPlans(data))
      .catch((err) => console.error(err));
  }, []);

  const classCategories = ['All', 'HIIT', 'Yoga & Mobility', 'Strength', 'Cardio'];

  const filteredClasses = classes.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(classSearch.toLowerCase()) ||
      item.description.toLowerCase().includes(classSearch.toLowerCase());

    if (classFilter === 'All') return matchesSearch;
    if (classFilter === 'HIIT') return matchesSearch && item.tag.includes('Intensity') && item.title.includes('HIIT');
    if (classFilter === 'Yoga & Mobility') return matchesSearch && item.title.includes('ZENITH');
    if (classFilter === 'Strength') return matchesSearch && item.title.includes('IRON');
    if (classFilter === 'Cardio') return matchesSearch && item.title.includes('VELOCITY');
    return matchesSearch;
  });

  const faqs = [
    {
      q: 'Can I cancel my membership anytime?',
      a: 'Yes, all our monthly memberships can be cancelled with 30 days notice. We believe in our service, so we don\'t lock you into long-term predatory contracts.'
    },
    {
      q: 'Are training sessions included?',
      a: 'Elite members receive 4 sessions monthly. Basic and Pro members can purchase individual or block sessions separately at the front desk or via our app.'
    },
    {
      q: 'What are your opening hours?',
      a: 'We are open 24/7 for all membership tiers. Key fob access is provided upon registration for after-hours training.'
    }
  ];

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus('sending');
    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };

    try {
      const res = await fetch('http://localhost:5000/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setContactStatus('success');
        e.target.reset();
        setTimeout(() => setContactStatus('idle'), 3000);
      } else {
        setContactStatus('error');
      }
    } catch (err) {
      console.error(err);
      setContactStatus('error');
    }
  };

  const scrollSmoothTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div class="min-h-screen bg-[#121415] text-[#e2e2e3] font-body-md flex flex-col scroll-smooth">
      <Navbar />

      <main class="flex-grow">

        {/* HERO SECTION */}
        <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          <div class="absolute inset-0 z-0">
            <img
              class="w-full h-full object-cover animate-subtle-zoom opacity-60"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIUkQrooVErq-HyU-5iWEbv9LGQT-Hx7kS3_yYtfI5kXNOa6RbP0ITeSMU3kzMpYF8F-V1t1o8qT7iC1tDULMMphlhs0XvBGsye1D5dHOZM4E29OShJE1zE6WogYVyNJjFHM6sHrqAd3bHQehLXBnzzkKrhldSzd0m7KAEga7UwLIEp9x4jvGEWP-rQLcrof0sSmcmQnRVqwJPZOWhnY4fGf9XvYLTs9GbjGDm6TAZVDnRjmD4QIvBGPlV-qMxo72gn71MbimAY-nn"
              alt="Gym deadlift athlete"
            />
            <div class="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          </div>
          <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="flex flex-col gap-4">
              <span class="text-primary-container font-label-bold tracking-widest text-xs md:text-sm">ELITE PERFORMANCE CENTER</span>
              <h1 class="font-display-lg text-4xl md:text-7xl text-on-surface uppercase leading-none mb-6">
                UNLEASH YOUR <br /><span class="text-primary-container">KINETIC</span> POTENTIAL
              </h1>
              <p class="font-body-lg text-on-surface-variant max-w-md mb-8 text-base md:text-lg">
                Experience the fusion of high-performance engineering and professional coaching. Our sanctuary of focus is designed for those who refuse to settle for average.
              </p>
              <div class="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollSmoothTo('membership')}
                  class="bg-primary-container text-on-primary-container px-8 py-3.5 rounded font-label-bold text-sm tracking-wider uppercase hover:shadow-[0_0_20px_rgba(255,83,87,0.4)] transition-all active:scale-95 cursor-pointer"
                >
                  Start Today
                </button>
                <button
                  onClick={() => scrollSmoothTo('classes')}
                  class="border-2 border-outline text-on-surface px-8 py-3.5 rounded font-label-bold text-sm tracking-wider uppercase hover:border-primary hover:text-primary transition-all cursor-pointer"
                >
                  View Classes
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES BENTO GRID */}
        <section class="py-24 bg-surface-container-lowest">
          <div class="max-w-7xl mx-auto px-6 md:px-12">
            <div class="text-center mb-16">
              <h2 class="font-headline-lg text-3xl md:text-5xl text-on-surface mb-4 uppercase">WHY IRON&amp;LIME?</h2>
              <div class="h-1 w-24 bg-primary-container mx-auto"></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Feature 1: Modern Equipment */}
              <div class="md:col-span-2 glass-card rounded-xl p-8 relative overflow-hidden group min-h-[250px] flex flex-col justify-end">
                <div class="relative z-10">
                  <span class="material-symbols-outlined text-primary-container text-4xl mb-4">fitness_center</span>
                  <h3 class="font-headline-md text-xl md:text-2xl text-on-surface mb-2">Modern Equipment</h3>
                  <p class="text-on-surface-variant font-body-md max-w-sm text-sm md:text-base">Precision-engineered strength and cardio machines. Built for athletes, accessible to everyone.</p>
                </div>
                <img
                  class="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSJrjJ9lOswSQ11Ag4CbY4wv3BmADdT7Yz_0ziR1E4OAIxw0mojRqWgbPm89jNe3jXN5AXXyG67lu1VOi6Nl6ZAf714Qs6pZaCLwmKvyTqYGj7WYUAgH9UCKFmdc8pp6GkhedDg98mdKG2ecbv-uJQ67bsHqFwIr8mLRx5-2OTGcmwh_UaX0OpacBzTRPUfCRQAxp4ogq56J_xInK2WzwSEGoI7vjyOYfc-NUZI_nBQbBxY8wOBuwN-8sQWMSsMuMhm38c3j77DFNB"
                  alt="Modern Equipment"
                />
              </div>
              {/* Feature 2: 24/7 Access */}
              <div class="glass-card rounded-xl p-8 flex flex-col justify-center items-center text-center border-primary-container/20 border-2">
                <span class="material-symbols-outlined text-primary-container text-6xl mb-6">schedule</span>
                <h3 class="font-headline-md text-xl md:text-2xl text-on-surface mb-2">24/7 Access</h3>
                <p class="text-on-surface-variant font-body-md text-sm md:text-base">Your goals don't sleep. Train on your schedule with secure biometric entry any time.</p>
              </div>
              {/* Feature 3: Expert Coaching */}
              <div class="glass-card rounded-xl p-8 relative overflow-hidden group min-h-[250px] flex flex-col justify-end">
                <div class="relative z-10">
                  <span class="material-symbols-outlined text-primary-container text-4xl mb-4">groups</span>
                  <h3 class="font-headline-md text-xl md:text-2xl text-on-surface mb-2">Expert Coaching</h3>
                  <p class="text-on-surface-variant font-body-md text-sm md:text-base">Certified performance specialists providing data-driven programming.</p>
                </div>
                <img
                  class="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCj5u1UYARSxFt1qj1iM1lgXiaa34tnX-nobeEkYljVEmrED6WgZC6tZZDmHG8hK9hmyd7vJIOKWC0IbbWh4KeAY1jr1CEhFYXoC9iEbGibtrdJwidf9_Z2ZR1qYypQ-bjJ2O2BJj0j3mv_FVrsqq7xiMi4ZZM1tteOA43JTO7XNwiOqn5eUFvBLg4g02Q0qkkJpJ2dzF-uv6tLzhHQTJKqt20kRPRyoEHZ_l3fNkavZMNX8Vb9S0mcnSMytMVKY5iWv1-8IyqPmc0t"
                  alt="Expert Coaching"
                />
              </div>
              {/* Feature 4: Recovery Suite */}
              <div class="md:col-span-2 glass-card rounded-xl p-8 flex items-center gap-6">
                <div class="flex-1">
                  <h3 class="font-headline-md text-xl md:text-2xl text-on-surface mb-2">Recovery Suite</h3>
                  <p class="text-on-surface-variant font-body-md text-sm md:text-base">Cryotherapy, infrared saunas, and compression therapy to ensure your body recovers as hard as it trains.</p>
                </div>
                <div class="hidden md:flex gap-4">
                  <div class="bg-primary-container/10 p-4 rounded">
                    <span class="material-symbols-outlined text-primary-container">ac_unit</span>
                  </div>
                  <div class="bg-primary-container/10 p-4 rounded">
                    <span class="material-symbols-outlined text-primary-container">hot_tub</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS COUNTER */}
        <section class="py-16 bg-background border-y border-outline-variant/30">
          <div class="max-w-7xl mx-auto px-6 md:px-12">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div class="text-primary-container font-display-lg text-3xl md:text-5xl mb-2">15k+</div>
                <div class="text-on-surface-variant font-label-bold uppercase tracking-widest text-[10px] md:text-xs">Sq. Ft Facility</div>
              </div>
              <div>
                <div class="text-primary-container font-display-lg text-3xl md:text-5xl mb-2">50+</div>
                <div class="text-on-surface-variant font-label-bold uppercase tracking-widest text-[10px] md:text-xs">Elite Classes</div>
              </div>
              <div>
                <div class="text-primary-container font-display-lg text-3xl md:text-5xl mb-2">12</div>
                <div class="text-on-surface-variant font-label-bold uppercase tracking-widest text-[10px] md:text-xs">Expert Coaches</div>
              </div>
              <div>
                <div class="text-primary-container font-display-lg text-3xl md:text-5xl mb-2">100%</div>
                <div class="text-on-surface-variant font-label-bold uppercase tracking-widest text-[10px] md:text-xs">Commitment</div>
              </div>
            </div>
          </div>
        </section>

        {/* CLASSES SECTION */}
        <section id="classes" class="py-24 max-w-7xl mx-auto px-6 md:px-12">
          <div class="text-center mb-16">
            <h2 class="font-headline-lg text-3xl md:text-5xl text-on-surface mb-4 uppercase">PROGRAMS &amp; CLASSES</h2>
            <div class="h-1 w-24 bg-primary-container mx-auto mb-6"></div>
            <p class="font-body-lg text-on-surface-variant max-w-2xl mx-auto text-sm md:text-base">Push beyond your limits with our premium workouts.</p>
          </div>

          <div class="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div class="flex flex-wrap gap-2.5">
              {classCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setClassFilter(cat)}
                  class={`px-5 py-2 rounded-full font-label-bold text-xs uppercase tracking-wider transition-all border cursor-pointer ${classFilter === cat
                      ? 'active-filter border-primary-container/20'
                      : 'bg-surface-container hover:bg-surface-container-high border-outline/20'
                    }`}
                >
                  {cat === 'All' ? 'All Programs' : cat}
                </button>
              ))}
            </div>
            <div class="relative w-full md:w-80">
              <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
              <input
                value={classSearch}
                onChange={(e) => setClassSearch(e.target.value)}
                class="w-full bg-surface-container border-none focus:ring-1 focus:ring-primary-container rounded-full pl-11 pr-4 py-2.5 text-on-surface text-xs outline-none"
                placeholder="Search classes..."
                type="text"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
            {filteredClasses.map((item, idx) => {
              const isLarge = idx === 0 || idx === 3;
              const colSpan = isLarge ? 'md:col-span-8' : 'md:col-span-4';
              return (
                <div key={item.id} class={`${colSpan} group relative overflow-hidden rounded-xl bg-surface-container-low p-2`}>
                  <div class="h-full relative overflow-hidden rounded-lg min-h-[350px]">
                    <img
                      class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-[0.5] absolute inset-0"
                      src={item.img}
                      alt={item.title}
                    />
                    <div class="absolute inset-0 bg-gradient-to-t from-[#121415] via-transparent to-transparent"></div>
                    <div class="absolute bottom-0 left-0 p-6 md:p-8 w-full z-10">
                      <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                        <div>
                          <div class="flex gap-2 mb-2">
                            <span class="bg-primary-container text-on-primary-fixed text-[10px] font-label-bold px-2 py-0.5 rounded uppercase tracking-wider">{item.tag}</span>
                            <span class="bg-surface-container-highest/60 backdrop-blur-sm text-on-background text-[10px] font-label-bold px-2 py-0.5 rounded uppercase tracking-wider">{item.duration}</span>
                          </div>
                          <h3 class="font-headline-lg text-xl md:text-2xl text-white mb-1">{item.title}</h3>
                          <p class="font-body-md text-on-surface-variant text-xs md:text-sm max-w-md">{item.description}</p>
                        </div>
                        <button
                          onClick={() => scrollSmoothTo('contact')}
                          class="bg-primary-container text-on-primary-fixed font-label-bold px-6 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-all cursor-pointer text-xs uppercase tracking-wider whitespace-nowrap"
                        >
                          Book Class
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* TRAINERS SECTION */}
        <section id="trainers" class="py-24 bg-surface-container-lowest">
          <div class="max-w-7xl mx-auto px-6 md:px-12">
            <div class="text-center mb-16">
              <h2 class="font-headline-lg text-3xl md:text-5xl text-on-surface mb-4 uppercase">EXPERT ARCHITECTS OF STRENGTH</h2>
              <div class="h-1 w-24 bg-primary-container mx-auto mb-6"></div>
              <p class="font-body-lg text-on-surface-variant max-w-2xl mx-auto text-sm md:text-base">Meet the world-class professionals dedicated to pushing your limits.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Trainer 1 */}
              <div class="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container h-[450px]">
                <img class="w-full h-full object-cover transition-transform duration-700 brightness-75 group-hover:brightness-90 absolute inset-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwFPzJIKFz1CvCFaSwXWDgCft2hrXJR6n20Iw1toJ2SBvN_C2f-vwfAy8EDtV2XiLw19KKNRPULN8MBhNCehdMxMqE31hA10DnvnayjncHZGEbcVmrr03kzcB6OBoKE2ylRWOZpBsoLvYutWd8TP1PzEgAtz8u9UlQ2FW5SoZN_3BYVsoD57-0JTQmVKNSnVAGZ5MqPF7tucqj11ZNKcZ3OMHhqPVFePchR3Zlbr_82oWm0XsHB6Zri6eMbeiKhvBnz9RtWbc2QAGp" alt="Marcus Vane" />
                <div class="absolute bottom-0 left-0 w-full p-6 md:p-8 bg-surface-container/90 backdrop-blur-md border-t border-white/5">
                  <div class="flex justify-between items-end">
                    <div>
                      <span class="bg-primary-container/20 text-primary-fixed px-3 py-1 rounded-full text-[10px] font-label-bold mb-2 inline-block uppercase tracking-wider">Head Strength Coach</span>
                      <h3 class="font-headline-lg text-xl md:text-2xl text-primary">Marcus Vane</h3>
                      <p class="font-body-md text-on-surface-variant italic mt-1 text-xs md:text-sm">"True strength is forged in the grind, long after the motivation has faded."</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Trainer 2 */}
              <div class="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container h-[450px]">
                <img class="w-full h-full object-cover transition-transform duration-700 brightness-75 group-hover:brightness-90 absolute inset-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6rgtWpkN6fdwnW2kOHB0sLgkolKCVXMc-UEVNfQiwBdxkIbhxwRup2W__KVIOrFO5dJ_z0LRjmIEclkLmc3E34S5QVNj_sC7HWI9ochbXbWq1ysr9OAoAlUUjMbMYfV-V4OhKlVL5YxrZCEEAjPrF0NnzhNtjsyICOMd_dgblNfd1fgH1ykDHdTttddgfNvoVeJu-OWdLOg0CnP2RVb8_I6N0RZLphV1wzSReGaqHZYxMP1vLDRq4U3IffB0NRN2mda4JL5aNvFGg" alt="Sarah Chen" />
                <div class="absolute bottom-0 left-0 w-full p-6 bg-surface-container/90 backdrop-blur-md border-t border-white/5">
                  <span class="bg-primary-container/20 text-primary-fixed px-3 py-1 rounded-full text-[10px] font-label-bold mb-2 inline-block uppercase tracking-wider">Nutrition Expert</span>
                  <h3 class="font-headline-md text-lg md:text-xl text-primary">Sarah Chen</h3>
                  <p class="font-body-md text-on-surface-variant mt-1 text-xs">Fueling peak performance through science-backed protocols.</p>
                </div>
              </div>
              {/* Trainer 3 */}
              <div class="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container h-[350px]">
                <img class="w-full h-full object-cover transition-transform duration-700 brightness-75 group-hover:brightness-90 absolute inset-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGDieSPinBxD5flRo5jzRm5WvkadiuVBOlfpn8mTCU_2osHjd_YklazGxGOpkIvu4e3VUVNVlb0OKA5939eCeocT9BV3kEjnkDDgI-zk5rry20eXbggDvCez8D8b2ddNjamleFR_qTL2XCjU5iLOeW_1dbu32LjpGu_RpzMGZz3dbO9yJu1d8Wb_NZAtlRRd8HDDUFB2z7kAOt6IBq0QGijCELUrw-SBp8ZUHKidV8vT-29NQsWyZQfPEeL1Dup999I_1vxIxqD3Qb" alt="Elena Rodriguez" />
                <div class="absolute bottom-0 left-0 w-full p-6 bg-surface-container/90 backdrop-blur-md border-t border-white/5">
                  <span class="bg-primary-container/20 text-primary-fixed px-3 py-1 rounded-full text-[10px] font-label-bold mb-2 inline-block uppercase tracking-wider">Mobility Specialist</span>
                  <h3 class="font-headline-md text-lg md:text-xl text-primary">Elena Rodriguez</h3>
                  <p class="font-body-md text-on-surface-variant mt-1 text-xs">Mastering the art of fluid power.</p>
                </div>
              </div>
              {/* Trainer 4 */}
              <div class="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container h-[350px]">
                <img class="w-full h-full object-cover transition-transform duration-700 brightness-75 group-hover:brightness-90 absolute inset-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA67HsVdilYJe3N7CFmizFP_x_Wy-28wtsJEbTmCT_GxGLPNlEtDJNBi9a9xrOwSSzEu99h1zg3sNz4Pdg1Ezk3ipk6orxiEIrKex6AFLihAeGvbQFJpqAu6l8X-6V-g8GJeAsdktax5DP91QDo22nfoHf2RWfREkbjvRLoSy_XoCwT-jM_TzTbZ4VZdB87fWZQLSewUCs4RGM-ehfO1enpzPkCIkIMi7KN2gUqvWOYmYdI9elZh5yzCUHnXEtR8LBKGH_lF5ka4vUT" alt="Jaxson Thorne" />
                <div class="absolute bottom-0 left-0 w-full p-6 bg-surface-container/90 backdrop-blur-md border-t border-white/5">
                  <span class="bg-primary-container/20 text-primary-fixed px-3 py-1 rounded-full text-[10px] font-label-bold mb-2 inline-block uppercase tracking-wider">HIIT &amp; Combat</span>
                  <h3 class="font-headline-md text-lg md:text-xl text-primary">Jaxson Thorne</h3>
                  <p class="font-body-md text-on-surface-variant mt-1 text-xs">Building mental grit through intensity.</p>
                </div>
              </div>
              {/* Trainer 5 */}
              <div class="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container h-[350px]">
                <img class="w-full h-full object-cover transition-transform duration-700 brightness-75 group-hover:brightness-90 absolute inset-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBm5JNLPDD5oC3Mrgo84Jtmfc5bmywAXlXFeYylv9IEwxAzGfFsOzfWmGMUnWVI_eMZexsLKZX7JN5lRrWAR-gEvtwE-fG04QzX-tyXqdc5usGceK3ulhEUqL5ND5nD6qeTUSeCaz9mc1iN5Jq7RfXhMIWzHUff_WOFN3aD10pvUN6KJOKqaY5tNsOKWIIQHxoJwqmAhvS6RlDvveN7Te6M3stIU4UsI-6ZhLKzXSkhBQhxW3LT_Bi9r68KqcrvBaPhfapKGZa_NpzW" alt="David Okafor" />
                <div class="absolute bottom-0 left-0 w-full p-6 bg-surface-container/90 backdrop-blur-md border-t border-white/5">
                  <span class="bg-primary-container/20 text-primary-fixed px-3 py-1 rounded-full text-[10px] font-label-bold mb-2 inline-block uppercase tracking-wider">Athletic Performance</span>
                  <h3 class="font-headline-md text-lg md:text-xl text-primary">David Okafor</h3>
                  <p class="font-body-md text-on-surface-variant mt-1 text-xs">Unlocking elite speed and agility.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MEMBERSHIP PLANS */}
        <section id="membership" class="py-24 max-w-7xl mx-auto px-6 md:px-12">
          <div class="text-center mb-16">
            <h1 class="font-display-lg text-3xl md:text-6xl mb-4 leading-none uppercase">COMMIT TO <span class="text-primary-container">EXCELLENCE</span></h1>
            <div class="h-1 w-24 bg-primary-container mx-auto mb-6"></div>
            <p class="font-body-lg text-on-surface-variant max-w-2xl mx-auto text-sm md:text-base">
              Choose the plan that fuels your ambition.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-20">
            {plans.map((plan) => {
              const isPro = plan.popular;
              return (
                <div
                  key={plan.name}
                  class={`p-8 rounded-xl flex flex-col justify-between group transition-all duration-300 relative ${isPro
                      ? 'bg-surface-container border-2 border-primary-container shadow-2xl md:scale-105 z-10'
                      : 'bg-surface-container-low border border-outline-variant hover:border-primary-container/50'
                    }`}
                >
                  {isPro && (
                    <div class="absolute top-0 right-0 bg-primary-container text-on-primary-fixed px-4 py-1 font-label-bold text-xs rounded-bl-lg uppercase tracking-wider">
                      BEST VALUE
                    </div>
                  )}
                  <div>
                    <div class="mb-8">
                      <span class={`font-label-bold text-xs uppercase tracking-widest ${isPro ? 'text-primary-container' : 'text-on-surface-variant'}`}>
                        {plan.tag}
                      </span>
                      <h3 class="font-headline-lg text-2xl md:text-3xl mt-2">{plan.name}</h3>
                    </div>
                    <div class="flex items-baseline gap-1 mb-8">
                      <span class="font-display-lg text-4xl md:text-5xl text-primary-container">${plan.price}</span>
                      <span class="text-on-surface-variant font-label-sm text-xs">/mo</span>
                    </div>
                    <ul class="space-y-4 mb-10">
                      {plan.benefits.map((benefit, i) => (
                        <li key={i} class="flex items-center gap-3">
                          <span class="material-symbols-outlined text-primary-container text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                          <span class="font-body-md text-on-surface text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => scrollSmoothTo('contact')}
                    class={`w-full py-4 font-label-bold text-xs uppercase tracking-wider rounded-lg active:scale-95 transition-all cursor-pointer ${isPro
                        ? 'bg-primary-container text-on-primary-fixed hover:brightness-110 shadow-[0_0_20px_rgba(255,83,87,0.3)]'
                        : 'border border-primary-container text-primary-container hover:bg-primary-container hover:text-on-primary-fixed'
                      }`}
                  >
                    {isPro ? 'Get Pro Access' : `Select ${plan.name}`}
                  </button>
                </div>
              );
            })}
          </div>

          {/* FAQs Accordion */}
          <div class="max-w-4xl mx-auto mt-20">
            <h2 class="font-headline-lg text-2xl md:text-3xl text-center mb-6 uppercase tracking-wider">FREQUENTLY ASKED</h2>
            <div class="space-y-2">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  class="bg-surface-container-low rounded-lg p-4 cursor-pointer hover:bg-surface-container transition-colors border border-outline-variant"
                >
                  <div class="flex justify-between items-center">
                    <span class="font-label-bold text-sm">{faq.q}</span>
                    <span class="material-symbols-outlined text-primary-container">
                      {activeFaq === idx ? 'expand_less' : 'expand_more'}
                    </span>
                  </div>
                  {activeFaq === idx && (
                    <p class="mt-4 text-on-surface-variant font-body-md text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT US */}
        <section id="contact" class="py-24 bg-surface-container-lowest">
          <div class="max-w-7xl mx-auto px-6 md:px-12">
            <div class="text-center mb-16">
              <h2 class="font-display-lg text-3xl md:text-6xl uppercase italic tracking-tighter mb-4">REACH OUT</h2>
              <div class="h-1 w-24 bg-primary-container mx-auto mb-6"></div>
              <p class="text-on-surface-variant font-body-lg max-w-2xl mx-auto text-sm md:text-base">Have questions? Our team is ready to help you shatter your limits.</p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Form */}
              <div class="lg:col-span-7 bg-surface-container-low p-6 md:p-12 rounded-xl border border-outline-variant/10">
                <h3 class="font-headline-lg text-xl md:text-2xl mb-6 uppercase tracking-wide">Send an Inquiry</h3>
                <form onSubmit={handleContactSubmit} class="space-y-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-1">
                      <label class="font-label-bold text-on-surface-variant block text-xs uppercase tracking-wider">Full Name</label>
                      <input
                        name="name"
                        class="w-full bg-surface-container-high border-none focus:ring-2 focus:ring-primary-container text-on-background rounded p-3.5 text-xs outline-none"
                        placeholder="John Doe"
                        type="text"
                        required
                      />
                    </div>
                    <div class="space-y-1">
                      <label class="font-label-bold text-on-surface-variant block text-xs uppercase tracking-wider">Email Address</label>
                      <input
                        name="email"
                        class="w-full bg-surface-container-high border-none focus:ring-2 focus:ring-primary-container text-on-background rounded p-3.5 text-xs outline-none"
                        placeholder="john@example.com"
                        type="email"
                        required
                      />
                    </div>
                  </div>
                  <div class="space-y-1">
                    <label class="font-label-bold text-on-surface-variant block text-xs uppercase tracking-wider">Subject</label>
                    <select
                      name="subject"
                      class="w-full bg-surface-container-high border-none focus:ring-2 focus:ring-primary-container text-on-background rounded p-3.5 text-xs outline-none"
                    >
                      <option>Membership Inquiry</option>
                      <option>Personal Training</option>
                      <option>Class Schedule</option>
                      <option>General Feedback</option>
                    </select>
                  </div>
                  <div class="space-y-1">
                    <label class="font-label-bold text-on-surface-variant block text-xs uppercase tracking-wider">Message</label>
                    <textarea
                      name="message"
                      class="w-full bg-surface-container-high border-none focus:ring-2 focus:ring-primary-container text-on-background rounded p-3.5 text-xs outline-none"
                      placeholder="How can we help you?"
                      rows="4"
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={contactStatus === 'sending'}
                    class={`font-label-bold px-10 py-3.5 rounded text-xs uppercase tracking-wider transition-all cursor-pointer ${contactStatus === 'sending' ? 'bg-primary-container/50 text-white/50 pointer-events-none' :
                        contactStatus === 'success' ? 'bg-green-600 text-white' :
                          contactStatus === 'error' ? 'bg-red-600 text-white' :
                            'bg-primary-container text-white hover:shadow-[0_0_30px_rgba(255,83,87,0.3)] hover:scale-[1.02]'
                      }`}
                  >
                    {contactStatus === 'sending' ? 'Sending...' :
                      contactStatus === 'success' ? 'Message Sent!' :
                        contactStatus === 'error' ? 'Error. Try Again' :
                          'Send Message'}
                  </button>
                </form>
              </div>

              {/* Sidebar */}
              <div class="lg:col-span-5 flex flex-col gap-6">
                <div class="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
                  <h3 class="font-headline-md text-lg mb-6 uppercase tracking-wide">Information</h3>
                  <div class="space-y-6">
                    <div class="flex items-start gap-4">
                      <span class="material-symbols-outlined text-primary-container text-3xl">location_on</span>
                      <div>
                        <p class="font-label-bold text-on-surface mb-1 text-xs uppercase tracking-wider">Physical Address</p>
                        <p class="text-on-surface-variant text-sm">1248 Titanium Blvd, Suite 100<br />Iron City, CA 90210</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-4">
                      <span class="material-symbols-outlined text-primary-container text-3xl">call</span>
                      <div>
                        <p class="font-label-bold text-on-surface mb-1 text-xs uppercase tracking-wider">Phone Number</p>
                        <p class="text-on-surface-variant text-sm">(555) 123-4567</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-4">
                      <span class="material-symbols-outlined text-primary-container text-3xl">schedule</span>
                      <div>
                        <p class="font-label-bold text-on-surface mb-1 text-xs uppercase tracking-wider">Operating Hours</p>
                        <ul class="text-on-surface-variant space-y-1 mt-1 text-sm">
                          <li class="flex justify-between gap-12"><span>Mon - Fri</span> <span>05:00 - 23:00</span></li>
                          <li class="flex justify-between gap-12"><span>Saturday</span> <span>07:00 - 20:00</span></li>
                          <li class="flex justify-between gap-12"><span>Sunday</span> <span>08:00 - 18:00</span></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Map */}
                <div class="flex-grow bg-surface-container-highest rounded-xl overflow-hidden relative min-h-[250px] border border-outline-variant/10 group">
                  <img
                    class="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-70 transition-all duration-700 absolute inset-0"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhnfiShl-5G8uythSrXAQVJpdkWXoHjHeYqemOgsUlEmBIv_ft0_CmreuaZx_TwIdHV3dX3tFuxUBvHSV4W3TjelQP7qRLtQg5xnG5eG8zmX9A8PIuCHlhr1_WDYHpTXVTWKXgc8gfV0dcrret9jGgM_2ZMzQSMNIci8y7c9gguZLA9pIFvYm4Snb1T0z9J50f-TurEqdAkJU3HDRA4TKMgCir9hB7Sc4mS_UoBprKe5funPal3bIe1-PkbGtxlVUeWxYcshIFrRk3"
                    alt="Map Grid"
                  />
                  <div class="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-[1px] group-hover:backdrop-blur-0 transition-all z-10">
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noreferrer"
                      class="bg-primary-container text-white px-5 py-2 rounded font-label-bold text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all cursor-pointer"
                    >
                      View Map
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Floating Action Button */}
      <button
        onClick={() => scrollSmoothTo('membership')}
        class="fixed bottom-6 right-6 bg-primary-container text-on-primary-fixed p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all z-40 flex items-center gap-2 group cursor-pointer"
      >
        <span class="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
        <span class="font-label-bold text-xs tracking-wider uppercase hidden group-hover:block transition-all">Quick Join</span>
      </button>

      <Footer setCurrentPage={scrollSmoothTo} />
    </div>
  );
}
