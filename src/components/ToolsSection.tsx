import { motion } from 'framer-motion';
import { Calendar, BookOpen, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ToolsSection() {
  const tools = [
    {
      icon: <Calendar size={24} />,
      title: "Compliance Calendar",
      desc: "Stay on top of all your compliance obligations with our comprehensive annual calendar.",
      link: "/calendar",
      color: "from-carolina to-un-blue"
    },
    {
      icon: <Bell size={24} />,
      title: "Latest Updates",
      desc: "Stay informed with the latest changes in tax laws, GST notifications, and regulatory updates.",
      link: "/updates",
      color: "from-un-blue to-max-purple"
    },
    {
      icon: <BookOpen size={24} />,
      title: "Digital Library",
      desc: "Access the latest Acts, Rules, Accounting Standards, and recent case laws - all auto-updated.",
      link: "/library",
      color: "from-un-blue to-carolina"
    }
  ];

  return (
    <section id="tools" className="py-24 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-block mb-4 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-un-blue/10 text-un-blue">
            Tools & Utilities
          </span>
          <h2 className="font-serif font-bold text-3xl md:text-5xl text-navy-900 leading-tight mb-6">
            Empowering Your <span className="text-un-blue italic">Financial Journey</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-un-blue to-carolina rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 leading-relaxed">
            Access our curated suite of tools, from tracking critical compliance deadlines to downloading essential acts and staying updated on new regulations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tools.map((tool, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Link to={tool.link} className="block h-full bg-brand-50 rounded-2xl p-8 border border-brand-100 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-white mb-6 bg-gradient-to-br ${tool.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {tool.icon}
                </div>
                <h3 className="font-serif font-bold text-2xl text-navy-900 mb-4 group-hover:text-brand-600 transition-colors">
                  {tool.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {tool.desc}
                </p>
                
                <div className="flex items-center gap-2 text-sm font-bold text-navy-900 group-hover:text-brand-600 transition-colors">
                  Explore Now <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
