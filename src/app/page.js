



// "use client";

// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   Globe,
//   MapPin,
//   BookOpen,
//   Users,
//   Zap,
//   Heart,
//   Star,
//   Telescope
  
// } from "lucide-react";


// import Button from "@/components/Button";
// import Card from "@/components/Card";

// export default function LandingPage() {
//   const BLOG_APP_URL = "https://share-lane-upy2.vercel.app/";

//   return (
//     <div className="min-h-screen bg-[#1a202c] text-gray-200">
//       {/* ================= HERO ================= */}
//       <section className="px-6 py-20 text-center max-w-6xl mx-auto">
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-4xl md:text-6xl font-bold mb-6 text-white"
//         >
//           Share<spam className="text-green-500"> Lane.</spam>
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.2 }}
//           className="text-lg md:text-xl text-gray-300 mb-10"
//         >
//           Users can seamlessly post, edit, and manage monument entries, ensuring accurate, up-to-date information is shared effortlessly.
//         </motion.p>

  
//       </section>

//       {/* ================= FEATURES ================= */}
//       <section className="px-6 py-15 max-w-6xl mx-auto">
// <h2 className="text-4xl font-bold text-center mb-14 text-green-500 flex items-center justify-center gap-3">
//   <Star className="h-8 w-8 text-yellow-400" fill="currentColor" />
//   Key Features
// </h2>

//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//           <Card
//             icon={BookOpen}
//             title="Daily Learning"
//             description="Discover a new monument every day with detailed history and facts."
//           />
//           <Card
//             icon={Globe}
//             title="World Landmarks"
//             description="Explore famous monuments from all around the globe."
//           />
//           <Card
//             icon={MapPin}
//             title="Location Info"
//             description="Get detailed information about each monument’s location and accessibility."
//           />
//           <Card
//             icon={Users}
//             title="Community Interaction"
//             description="Read stories from other explorers and share your experiences."
//           />
//           <Card
//             icon={Zap}
//             title="Fast & Lightweight"
//             description="Optimized for speed with a clean, responsive interface."
//           />
//           <Card
//              icon={Globe}
//              title="Global Coverage"
//              description="Explore monuments from around the world with detailed information and images."
//             />
//         </div>
//       </section>

//       {/* ================= HOW IT WORKS ================= */}
//       <section className="px-6 py-24">
//         <h2 className="text-3xl font-bold text-center mb-16 text-green-500 flex items-center justify-center gap-3">
//   <BookOpen className="h-8 w-8 text-yellow-400" />
//   How It Works
// </h2>

//         <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 text-center">
//           <div>
//             <span className="text-2xl font-bold text-green-500">1</span>
//             <p className="mt-3 text-gray-300">
//               Browse the daily featured monument
//             </p>
//           </div>
//           <div>
//             <span className="text-2xl font-bold text-green-500">2</span>
//             <p className="mt-3 text-gray-300">
//               Learn its history, significance, and fun facts
//             </p>
//           </div>
//           <div>
//             <span className="text-2xl font-bold text-green-500">3</span>
//             <p className="mt-3 text-gray-300">
//               Share your insights or bookmark it for later
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* ================= CTA ================= */}
//       <section className="px-6 py-28 text-center">
//          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-green-500 flex items-center justify-center gap-3">
//   <Telescope className="h-8 w-8 text-yellow-400" />
//   Start Exploring Today
// </h2>

//         <p className="text-gray-300 mb-10">
//           Join our platform and travel through history.
//         </p>

//         <Button href={BLOG_APP_URL} variant="primary">
//           Visit Now
//         </Button>
//       </section>

//       {/* ================= FOOTER ================= */}
//       <footer className="px-6 py-10 text-center text-sm text-gray-400  bg-gray-900">
//        <p className="flex items-center justify-center gap-2">
//   Created with <Heart className="h-4 w-4 text-red-500" fill="currentColor" /> by
//   <span className="font-medium text-gray-200">Soumya Shri</span>
// </p>
//         <p className="mt-2">
//           © {new Date().getFullYear()} Monument Explorer. All rights reserved.
//         </p>
//         <p className="mt-1 text-xs text-gray-500">
//           This landing page is created for demonstration purposes.
//         </p>
//       </footer>
//     </div>
//   );
// }
















"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  MapPin,
  BookOpen,
  Users,
  Zap,
  Heart,
  Star,
  Telescope
} from "lucide-react";

import Button from "@/components/Button";
import Card from "@/components/Card";

export default function LandingPage() {
  const BLOG_APP_URL = "https://share-lane-upy2.vercel.app/";

  return (
    <div className="min-h-screen bg-[#1a202c] text-gray-200">
      {/* ================= HERO ================= */}
      <section className="px-6 py-20 text-center max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6 text-white"
        >
          Share<spam className="text-green-500"> Lane.</spam>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-xl text-gray-300 mb-10"
        >
         A blogging website where users can seamlessly post, edit, and manage monument entries, ensuring accurate, up-to-date information is shared effortlessly.
        </motion.p>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="px-6 py-15 max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-14 text-green-500 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Star className="h-8 w-8 text-yellow-400" fill="currentColor" />
          Key Features
        </motion.h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card
              icon={BookOpen}
              title="Daily Learning"
              description="Discover a new monument every day with detailed history and facts."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card
              icon={Globe}
              title="World Landmarks"
              description="Explore famous monuments from all around the globe."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card
              icon={MapPin}
              title="Location Info"
              description="Get detailed information about each monument’s location and accessibility."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card
              icon={Users}
              title="Community Interaction"
              description="Read stories from other explorers and share your experiences."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card
              icon={Zap}
              title="Fast & Lightweight"
              description="Optimized for speed with a clean, responsive interface."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card
              icon={Globe}
              title="Global Coverage"
              description="Explore monuments from around the world with detailed information and images."
            />
          </motion.div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="px-6 py-24">
        <motion.h2
          className="text-3xl font-bold text-center mb-16 text-green-500 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <BookOpen className="h-8 w-8 text-yellow-400" />
          How It Works
        </motion.h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          {[ 
            "Browse the daily featured monument",
            "Learn its history, significance, and fun facts",
            "Share your insights or bookmark it for later"
          ].map((text, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <span className="text-2xl font-bold text-green-500">{index + 1}</span>
              <p className="mt-3 text-gray-300">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-6 py-28 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6 text-green-500 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Telescope className="h-8 w-8 text-yellow-400" />
          Start Exploring Today
        </motion.h2>

        <motion.p
          className="text-gray-300 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Join our platform and travel through history.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Button href={BLOG_APP_URL} variant="primary">
            Visit Now
          </Button>
        </motion.div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="px-6 py-10 text-center text-sm text-gray-400 bg-gray-900">
        <motion.p
          className="flex items-center justify-center gap-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Created with <Heart className="h-4 w-4 text-red-500" fill="currentColor" /> by
          <span className="font-medium text-gray-200">Soumya Shri</span>
        </motion.p>
        <motion.p
          className="mt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          © {new Date().getFullYear()} Monument Explorer. All rights reserved.
        </motion.p>
        <motion.p
          className="mt-1 text-xs text-gray-500"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          This landing page is created for demonstration purposes.
        </motion.p>
      </footer>
    </div>
  );
}
