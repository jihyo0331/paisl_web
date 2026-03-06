import React from 'react';
import { motion } from 'motion/react';
import { 
  Terminal, 
  Server, 
  Cpu, 
  Code, 
  Database, 
  Command, 
  CircuitBoard, 
  Bot,
  Shield,
  MapPin,
  Users,
  Phone,
  ArrowRight
} from 'lucide-react';

const curriculum = [
  { title: '운영체제', icon: Terminal, description: '시스템 소프트웨어의 핵심, 프로세스 관리 및 메모리 구조를 학습합니다.' },
  { title: '컴퓨터 구조', icon: Server, description: '현대 컴퓨터 시스템의 설계, 구성 및 내부 동작 원리를 이해합니다.' },
  { title: '디지털 논리 회로', icon: Cpu, description: '디지털 회로, 논리 게이트 및 하드웨어 설계의 기초를 마스터합니다.' },
  { title: '프로그래밍 언어', icon: Code, description: 'C, C++, Rust, Python을 활용한 시스템 레벨 프로그래밍을 깊이 있게 다룹니다.' },
  { title: '자료구조 및 알고리즘', icon: Database, description: '문제 해결 능력, 효율성 및 알고리즘적 사고의 탄탄한 기반을 구축합니다.' },
  { title: '리눅스', icon: Command, description: '리눅스 환경, 커널 내부 구조 및 고급 쉘 스크립팅을 마스터합니다.' },
  { title: '임베디드 시스템', icon: CircuitBoard, description: '마이크로컨트롤러, IoT 기기 및 물리적 하드웨어를 위한 소프트웨어를 개발합니다.' },
  { title: '인공지능', icon: Bot, description: '물리적 보안 분야에 적용되는 머신러닝 모델과 AI 애플리케이션을 탐구합니다.' },
];

// Reusable Liquid Glass Style
const glassStyle = {
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(30px) contrast(110%) saturate(150%)',
  WebkitBackdropFilter: 'blur(30px) contrast(110%) saturate(150%)',
  boxShadow: `
    inset 1px 1px 2px rgba(255, 255, 255, 0.9), 
    inset -1px -1px 3px rgba(16, 62, 121, 0.1), 
    0 8px 32px rgba(16, 62, 121, 0.15),
    0 0 0 1px rgba(255, 255, 255, 0.3)
  `,
  border: '1px solid rgba(255, 255, 255, 0.6)',
  borderTop: '1px solid rgba(255, 255, 255, 0.8)',
  borderLeft: '1px solid rgba(255, 255, 255, 0.8)',
};

const orbStyle = {
  background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8) 0%, rgba(139, 92, 246, 0.1) 40%, rgba(16, 62, 121, 0.2) 100%)',
  backdropFilter: 'blur(16px) contrast(120%) saturate(130%)',
  WebkitBackdropFilter: 'blur(16px) contrast(120%) saturate(130%)',
  boxShadow: `
    inset 15px 15px 30px rgba(255, 255, 255, 0.9), 
    inset 2px 2px 5px rgba(255, 255, 255, 1), 
    inset -15px -15px 30px rgba(16, 62, 121, 0.2), 
    inset -2px -2px 40px rgba(16, 62, 121, 0.3), 
    0 30px 60px rgba(16, 62, 121, 0.2)
  `,
  border: '1px solid rgba(255, 255, 255, 0.5)'
};

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#f4f7f9] text-slate-800 font-sans overflow-x-hidden selection:bg-[#103E79]/20">
      
      {/* Animated Liquid Background Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{ x: [0, 50, -30, 0], y: [0, -50, 30, 0], scale: [1, 1.1, 0.9, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-[#103E79] to-[#8b5cf6] opacity-[0.08] blur-[100px]"
        />
        <motion.div 
          animate={{ x: [0, -40, 20, 0], y: [0, 60, -40, 0], scale: [1, 0.9, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-tr from-[#103E79] to-[#38bdf8] opacity-[0.08] blur-[120px]"
        />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/20 bg-white/30 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#103E79] to-[#2a5ca8] flex items-center justify-center shadow-md">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tight text-[#103E79]">PASL</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#103E79]/70">
            <a href="#curriculum" className="hover:text-[#103E79] transition-colors relative group">
              Curriculum
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#103E79] transition-all group-hover:w-full"></span>
            </a>
            <a href="#info" className="hover:text-[#103E79] transition-colors relative group">
              Info
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#103E79] transition-all group-hover:w-full"></span>
            </a>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 text-sm font-bold text-white bg-[#103E79] hover:bg-[#0c2e5a] rounded-full shadow-lg shadow-[#103E79]/20 transition-colors"
          >
            Apply Now
          </motion.button>
        </div>
      </motion.nav>

      <main className="relative z-10">
        
        {/* Hero Section */}
        <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative z-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 border border-white/60 text-[#103E79] text-xs font-bold mb-6 backdrop-blur-sm shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-[#103E79] animate-pulse"></span>
                RECRUITING FOR 2026
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] text-slate-900 mb-6"
              >
                Physical AI <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#103E79] to-[#8b5cf6]">
                  Security Lab
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed"
              >
                한세사이버보안고등학교의 시스템 소프트웨어, 하드웨어 취약점, 그리고 인공지능 보안을 연구하는 전문 동아리입니다.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4"
              >
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(16, 62, 121, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="h-14 px-8 bg-[#103E79] text-white font-bold rounded-full flex items-center gap-2 transition-colors shadow-xl shadow-[#103E79]/20"
                >
                  지원하기 <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  className="h-14 px-8 bg-white/40 border border-white/60 text-[#103E79] font-bold rounded-full transition-colors backdrop-blur-md"
                >
                  자세히 보기
                </motion.button>
              </motion.div>
            </div>

            {/* Hero Visual: Floating Liquid Orbs */}
            <div className="relative h-[400px] md:h-[500px] flex items-center justify-center pointer-events-none">
              <motion.div 
                animate={{ y: [-20, 20, -20], rotate: [0, 15, -10, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full z-20"
                style={orbStyle}
              />
              <motion.div 
                animate={{ y: [20, -20, 20], x: [20, -20, 20], scale: [1, 1.1, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute right-0 bottom-10 w-40 h-40 md:w-48 md:h-48 rounded-full z-10"
                style={{...orbStyle, background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.7) 0%, rgba(56,189,248,0.1) 50%, rgba(16,62,121,0.2) 100%)'}}
              />
            </div>
          </div>
        </section>

        {/* Curriculum Grid Section */}
        <section id="curriculum" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-black text-[#103E79] mb-4">교육과정</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                기초부터 심화까지, 하드웨어와 소프트웨어를 아우르는 체계적인 커리큘럼을 제공합니다.
              </p>
            </motion.div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {curriculum.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="p-8 rounded-[2rem] group cursor-default"
                  style={glassStyle}
                >
                  <motion.div 
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    className="w-12 h-12 rounded-2xl bg-[#103E79]/10 flex items-center justify-center mb-6 group-hover:bg-[#103E79] group-hover:text-white text-[#103E79] transition-colors duration-300 shadow-inner"
                  >
                    <item.icon className="w-6 h-6" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Info Bento Box Section */}
        <section id="info" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              
              {/* Location */}
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2.5rem] flex flex-col items-center text-center"
                style={glassStyle}
              >
                <div className="w-16 h-16 rounded-full bg-white/60 flex items-center justify-center mb-6 shadow-sm border border-white">
                  <MapPin className="w-8 h-8 text-[#103E79]" />
                </div>
                <h3 className="text-xl font-bold text-[#103E79] mb-2">장소(대기실)</h3>
                <p className="text-slate-700 font-medium">4층 클라우드 보안실</p>
              </motion.div>

              {/* Recruitment */}
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2.5rem] flex flex-col items-center text-center"
                style={glassStyle}
              >
                <div className="w-16 h-16 rounded-full bg-white/60 flex items-center justify-center mb-6 shadow-sm border border-white">
                  <Users className="w-8 h-8 text-[#103E79]" />
                </div>
                <h3 className="text-xl font-bold text-[#103E79] mb-2">모집인원</h3>
                <p className="text-slate-700 font-medium">한세사이버보안고 재학생<br/>종합 3~4인</p>
              </motion.div>

              {/* Contact */}
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2.5rem] flex flex-col items-center text-center"
                style={glassStyle}
              >
                <div className="w-16 h-16 rounded-full bg-white/60 flex items-center justify-center mb-6 shadow-sm border border-white">
                  <Phone className="w-8 h-8 text-[#103E79]" />
                </div>
                <h3 className="text-xl font-bold text-[#103E79] mb-2">문의</h3>
                <p className="text-slate-700 font-medium">부장: 010-8340-5088<br/>차장: 010-9590-0859</p>
              </motion.div>

            </motion.div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-white/30 bg-white/20 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#103E79]" />
            <span className="font-bold text-[#103E79] tracking-widest">PASL</span>
          </div>
          <p className="text-sm text-slate-500 font-medium">
            © {new Date().getFullYear()} Physical AI Security Laboratory. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
