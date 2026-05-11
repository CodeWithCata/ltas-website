// "use client";

// import React, { useRef, useEffect, useState } from "react";
// import Image from "next/image";
// import { Mail, User, FileText, Phone } from "lucide-react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import SectionTitle from "@/components/ui/SectionTitle";
// import { leadershipTeam, type Leader } from "@/lib/data/about/leadership";

// gsap.registerPlugin(ScrollTrigger);

// function LeaderCube({ leader, index }: { leader: Leader; index: number }) {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const cubeRef = useRef<HTMLDivElement>(null);
//   const [isHovered, setIsHovered] = useState(false);
//   const autoRotateRef = useRef<gsap.core.Tween | null>(null);
//   const rotationRef = useRef(0);

//   useEffect(() => {
//     const cube = cubeRef.current;
//     if (!cube) return;

//     // Entrance animation
//     gsap.fromTo(
//       cube,
//       { opacity: 0, y: 60, rotateX: -15, rotateY: 30 },
//       {
//         opacity: 1,
//         y: 0,
//         rotateX: -8,
//         rotateY: rotationRef.current,
//         duration: 1,
//         delay: index * 0.15,
//         ease: "power3.out",
//         scrollTrigger: {
//           trigger: cube,
//           start: "top 88%",
//           toggleActions: "play none none none",
//         },
//       }
//     );
//   }, [index]);

//   useEffect(() => {
//     if (isHovered) {
//       // Stop auto-rotation, let user control
//       if (autoRotateRef.current) autoRotateRef.current.kill();
//     } else {
//       // Resume slow auto-rotation
//       autoRotateRef.current = gsap.to(cubeRef.current, {
//         rotateY: "+=360",
//         duration: 20,
//         repeat: -1,
//         ease: "none",
//       });
//     }

//     return () => {
//       if (autoRotateRef.current) autoRotateRef.current.kill();
//     };
//   }, [isHovered]);

//   const handleMouseMove = (e: React.MouseEvent) => {
//     if (!isHovered || !cubeRef.current) return;
//     const rect = e.currentTarget.getBoundingClientRect();
//     const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
//     const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

//     gsap.to(cubeRef.current, {
//       rotateY: rotationRef.current + x * 45,
//       rotateX: -8 - y * 20,
//       duration: 0.6,
//       ease: "power2.out",
//     });
//   };

//   const handleMouseLeave = () => {
//     setIsHovered(false);
//     if (cubeRef.current) {
//       rotationRef.current = rotationRef.current % 360;
//       gsap.to(cubeRef.current, {
//         rotateY: rotationRef.current,
//         rotateX: -8,
//         duration: 0.8,
//         ease: "power2.out",
//       });
//     }
//   };

//   const handleMouseEnter = () => {
//     setIsHovered(true);
//   };

//   const faceClasses = "absolute inset-0 backface-hidden rounded-2xl overflow-hidden";

//   return (
//     <div
//       ref={containerRef}
//       className="relative"
//       style={{ perspective: "1200px", height: "420px" }}
//       onMouseEnter={handleMouseEnter}
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//     >
//       <div
//         ref={cubeRef}
//         className="relative w-full h-full transition-transform duration-100"
//         style={{ transformStyle: "preserve-3d" }}
//       >
//         {/* Front face - Photo */}
//         <div
//           className={faceClasses}
//           style={{ transform: "translateZ(160px)" }}
//         >
//           <div className="relative w-full h-full bg-gray-100">
//             <Image
//               src={leader.image}
//               alt={leader.name}
//               fill
//               className="object-cover"
//               sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
//             />
//             {/* Name overlay */}
//             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-5">
//               <h3 className="text-white font-bold text-lg">{leader.name}</h3>
//               <p className="text-accent text-sm font-medium">{leader.role}</p>
//             </div>
//           </div>
//         </div>

//         {/* Right face - Bio */}
//         <div
//           className={faceClasses}
//           style={{ transform: "rotateY(90deg) translateZ(160px)" }}
//         >
//           <div className="w-full h-full bg-background border border-border flex flex-col p-6">
//             <div className="flex items-center gap-2 mb-4">
//               <FileText className="w-5 h-5 text-primary" />
//               <span className="text-xs font-semibold text-primary uppercase tracking-wider">Despre</span>
//             </div>
//             <h3 className="text-lg font-bold text-text-primary mb-3">{leader.name}</h3>
//             <p className="text-text-secondary text-sm leading-relaxed flex-1 overflow-y-auto">
//               {leader.bio}
//             </p>
//           </div>
//         </div>

//         {/* Back face - Contact */}
//         <div
//           className={faceClasses}
//           style={{ transform: "rotateY(180deg) translateZ(160px)" }}
//         >
//           <div className="w-full h-full bg-primary-dark text-white flex flex-col items-center justify-center p-6 text-center">
//             <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-5">
//               <User className="w-8 h-8 text-accent" />
//             </div>
//             <h3 className="text-lg font-bold mb-2">{leader.name}</h3>
//             {leader.email && (
//               <a
//                 href={`mailto:${leader.email}`}
//                 className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors text-sm mt-4"
//               >
//                 <Mail className="w-4 h-4" />
//                 <span>{leader.email}</span>
//               </a>
//             )}
//           </div>
//         </div>

//         {/* Left face - Role detail */}
//         <div
//           className={faceClasses}
//           style={{ transform: "rotateY(-90deg) translateZ(160px)" }}
//         >
//           <div className="w-full h-full bg-background border border-border flex flex-col items-center justify-center p-6 text-center">
//             <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
//               <Phone className="w-8 h-8 text-primary" />
//             </div>
//             <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Rol</p>
//             <p className="text-lg font-bold text-text-primary mb-3">{leader.role}</p>
//             <p className="text-text-secondary text-sm">
//               {leader.subjects ? leader.subjects.join(" • ") : "Liceul Teoretic Anghel Saligny"}
//             </p>
//           </div>
//         </div>

//         {/* Top face */}
//         <div
//           className={faceClasses}
//           style={{ transform: "rotateX(90deg) translateZ(160px)" }}
//         >
//           <div className="w-full h-full bg-accent/10 flex items-center justify-center">
//             <div className="text-center">
//               <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
//                 <span className="text-accent font-bold text-xl">{leader.name.charAt(0)}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom face */}
//         <div
//           className={faceClasses}
//           style={{ transform: "rotateX(-90deg) translateZ(160px)" }}
//         >
//           <div className="w-full h-full bg-primary/5 flex items-center justify-center">
//             <p className="text-primary/20 font-bold text-sm">LTAS</p>
//           </div>
//         </div>
//       </div>

//       {/* Edge glow indicator */}
//       <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-0 group-hover/cube:opacity-100 transition-opacity duration-300">
//         <div className="w-1.5 h-1.5 rounded-full bg-accent/60 animate-pulse" />
//         <span className="text-[10px] text-text-secondary">Rotește</span>
//       </div>
//     </div>
//   );
// }

// export default function LeadershipCards() {
//   return (
//     <section id="leadership" className="py-20 md:py-28 bg-white relative overflow-hidden">
//       {/* Background texture */}
//       <div
//         className="absolute inset-0 opacity-[0.012] pointer-events-none"
//         style={{
//           backgroundImage: `
//             linear-gradient(rgba(153,27,27,0.2) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(153,27,27,0.2) 1px, transparent 1px)
//           `,
//           backgroundSize: "60px 60px",
//         }}
//       />

//       {/* Large faded ring */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-accent/[0.03] pointer-events-none" />

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <SectionTitle
//           title="Echipa de conducere"
//           subtitle="Oamenii dedicați care coordonează activitatea liceului și asigură excelența academică"
//           alignment="center"
//           accent="gold"
//           className="mb-16"
//         />

//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
//           {leadershipTeam.map((leader: typeof leadershipTeam[number], index: number) => (
//             <LeaderCube key={leader.id} leader={leader} index={index} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }