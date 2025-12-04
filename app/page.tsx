'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import FloatingShapes from './components/FloatingShapes';
import GridBackground from './components/GridBackground';
import SkillCircle from './components/SkillCircle';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);

  const projects = [
    {
      title: 'DeFi Yield Protocol',
      description: 'A revolutionary DeFi platform enabling yield farming, liquidity pools, and automated market making with advanced smart contract architecture.',
      tech: ['Solidity', 'React', 'Web3.js', 'Ethereum'],
      gradient: 'from-cyan-400 to-blue-500',
    },
    {
      title: 'NFT Marketplace',
      description: 'Full-featured NFT marketplace with minting, trading, and auction capabilities. Integrated with IPFS for decentralized storage.',
      tech: ['Next.js', 'IPFS', 'Ethereum', 'TypeScript'],
      gradient: 'from-purple-400 to-pink-500',
    },
    {
      title: 'DAO Governance Platform',
      description: 'Decentralized autonomous organization with on-chain voting, proposal system, and treasury management.',
      tech: ['Solidity', 'GraphQL', 'React', 'The Graph'],
      gradient: 'from-pink-400 to-purple-500',
    },
    {
      title: 'Blockchain Explorer',
      description: 'Real-time blockchain explorer with transaction tracking, smart contract verification, and analytics dashboard.',
      tech: ['React', 'TypeScript', 'Web3', 'Node.js'],
      gradient: 'from-blue-400 to-cyan-500',
    },
    {
      title: 'Cross-Chain Bridge',
      description: 'Secure cross-chain asset transfer protocol enabling seamless movement of tokens across multiple blockchains.',
      tech: ['Solidity', 'Rust', 'React', 'Polkadot'],
      gradient: 'from-cyan-400 to-purple-500',
    },
    {
      title: 'Web3 Social Network',
      description: 'Decentralized social platform with token-based rewards, content monetization, and community governance.',
      tech: ['IPFS', 'Ethereum', 'React', 'GraphQL'],
      gradient: 'from-purple-400 to-pink-500',
    },
  ];

  const skills = [
    { name: 'Solidity', percentage: 95, color: '#00f5ff' },
    { name: 'Ethereum', percentage: 90, color: '#b537f2' },
    { name: 'React', percentage: 92, color: '#ff006e' },
    { name: 'Web3.js', percentage: 88, color: '#0066ff' },
    { name: 'TypeScript', percentage: 90, color: '#00f5ff' },
    { name: 'Next.js', percentage: 93, color: '#b537f2' },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', href: 'https://twitter.com', color: 'from-cyan-400 to-blue-500' },
    { name: 'GitHub', icon: '⚡', href: 'https://github.com', color: 'from-purple-400 to-pink-500' },
    { name: 'LinkedIn', icon: '💼', href: 'https://linkedin.com', color: 'from-pink-400 to-purple-500' },
    { name: 'Discord', icon: '💬', href: 'https://discord.com', color: 'from-blue-400 to-cyan-500' },
  ];

  return (
    <main className="relative min-h-screen bg-[#0a0a0f] text-[#e0e0e0]">
      <LoadingScreen />
      <CustomCursor />
      <GridBackground />
      <FloatingShapes />
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 right-1/3 w-80 h-80 rounded-full bg-pink-400/15 blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, -100, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 12, repeat: Infinity }}
          />
        </div>

        <motion.div
          style={{ opacity, scale }}
          className="relative z-10 max-w-6xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-block px-6 py-2 rounded-full glass-card border-cyan-400/30"
          >
            <span className="text-sm text-cyan-400 font-medium">Web3 Developer & Blockchain Architect</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-7xl md:text-9xl font-bold mb-8 leading-tight font-heading"
          >
            <span className="block gradient-text glow-text">YIHENG</span>
            <span className="block text-5xl md:text-7xl mt-4 gradient-text">
              Building the Future
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-[#e0e0e0]/70 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Crafting decentralized experiences and innovative blockchain solutions
            that push the boundaries of what&apos;s possible in the Web3 ecosystem.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <motion.button
              className="group px-10 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 text-[#0a0a0f] font-bold text-lg hover:shadow-2xl hover:shadow-cyan-400/50 transition-all relative overflow-hidden interactive"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Projects
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>

            <motion.button
              className="px-10 py-4 rounded-full glass-card border-cyan-400/30 text-[#e0e0e0] font-semibold text-lg hover:border-cyan-400/50 transition-all interactive"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Resume
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-12 rounded-3xl"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center">
                <div className="profile-glow">
                  <div className="w-64 h-64 rounded-full bg-gradient-to-br from-cyan-400 via-purple-400 to-pink-400 p-1">
                    <div className="w-full h-full rounded-full bg-[#0a0a0f] flex items-center justify-center text-6xl">
                      👨‍💻
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <motion.h2
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-5xl font-bold mb-6 gradient-text font-heading"
                >
                  About Me
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-[#e0e0e0]/80 leading-relaxed mb-4"
                >
                  I&apos;m a passionate Web3 developer and blockchain architect dedicated to building
                  the next generation of decentralized applications. With deep expertise in smart contract
                  development, DeFi protocols, and modern web technologies, I create seamless experiences
                  that bridge the gap between traditional web and the decentralized future.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-lg text-[#e0e0e0]/80 leading-relaxed"
                >
                  My work focuses on creating intuitive interfaces for complex blockchain interactions,
                  ensuring that the power of Web3 is accessible to everyone while maintaining the highest
                  standards of security and user experience.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 flex flex-wrap gap-3"
                >
                  {['Smart Contracts', 'DeFi', 'NFTs', 'DAOs', 'Web3', 'Blockchain'].map((skill, i) => (
                    <span
                      key={skill}
                      className="tech-badge"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    >
                      {skill}
                    </span>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center gradient-text font-heading"
          >
            Skills & Technologies
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12">
            {skills.map((skill, i) => (
              <SkillCircle
                key={skill.name}
                skill={skill.name}
                percentage={skill.percentage}
                color={skill.color}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center gradient-text font-heading"
          >
            Featured Projects
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card glass-card-hover p-8 rounded-2xl group cursor-pointer interactive"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.gradient} mb-6 flex items-center justify-center text-3xl float`}>
                  🚀
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#e0e0e0] font-heading">{project.title}</h3>
                <p className="text-[#e0e0e0]/70 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-8 text-center gradient-text font-heading"
          >
            Let&apos;s Build Together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-[#e0e0e0]/70 mb-12 text-center"
          >
            Ready to bring your Web3 vision to life? Let&apos;s connect and create something amazing.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8 rounded-3xl space-y-6"
          >
            <div>
              <label className="block text-cyan-400 mb-2 font-medium">Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-cyan-400 mb-2 font-medium">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-xl"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label className="block text-cyan-400 mb-2 font-medium">Message</label>
              <textarea
                rows={6}
                className="w-full px-4 py-3 rounded-xl resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <motion.button
              type="submit"
              className="w-full px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 text-[#0a0a0f] font-bold text-lg hover:shadow-2xl hover:shadow-cyan-400/50 transition-all interactive"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 mt-12"
          >
            {socialLinks.map((social, i) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-card px-8 py-4 rounded-full hover:scale-110 transition-all interactive bg-gradient-to-r ${social.color} bg-clip-text text-transparent font-bold`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <span className="text-2xl mr-2">{social.icon}</span>
                {social.name}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-cyan-400/10">
        <div className="max-w-6xl mx-auto text-center text-[#e0e0e0]/50">
          <p>© 2024 Yiheng. Built with Next.js and Web3 technologies.</p>
        </div>
      </footer>
    </main>
  );
}
