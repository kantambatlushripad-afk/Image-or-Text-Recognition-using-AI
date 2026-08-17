import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck, Receipt, CreditCard, ShoppingBag, Car, PackageCheck, Eye, ShieldAlert } from 'lucide-react';

export const ApplicationsSection: React.FC = () => {
  const applications = [
    {
      title: 'Document Digitization',
      desc: 'Convert physical paper archives into searchable, indexable OCR database records.',
      icon: FileCheck,
      color: 'border-accent/40 text-accent',
    },
    {
      title: 'Invoice Processing',
      desc: 'Automate financial data extraction from invoices, receipts, and line item tables.',
      icon: Receipt,
      color: 'border-purpleAccent/40 text-purpleAccent',
    },
    {
      title: 'ID Recognition',
      desc: 'Extract passports, drivers licenses, and security badges with high precision.',
      icon: CreditCard,
      color: 'border-emerald-400/40 text-emerald-400',
    },
    {
      title: 'Retail Recognition',
      desc: 'Track shelf stock, product labels, and checkout basket item classification.',
      icon: ShoppingBag,
      color: 'border-amber-400/40 text-amber-400',
    },
    {
      title: 'Traffic Monitoring',
      desc: 'Detect vehicle types, speed estimation, license plates, and pedestrian counts.',
      icon: Car,
      color: 'border-red-400/40 text-red-400',
    },
    {
      title: 'Inventory Management',
      desc: 'Automate warehouse barcode reading, package tracking, and pallet counting.',
      icon: PackageCheck,
      color: 'border-blue-400/40 text-blue-400',
    },
    {
      title: 'Accessibility',
      desc: 'Provide visual description and real-time text-to-speech for visually impaired users.',
      icon: Eye,
      color: 'border-accent/40 text-accent',
    },
    {
      title: 'Smart Surveillance',
      desc: 'Detect perimeter breaches, unauthorized entry, and object tracking safety alerts.',
      icon: ShieldAlert,
      color: 'border-purpleAccent/40 text-purpleAccent',
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-white/55 font-mono">
              PRODUCTION USE CASES
            </span>
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
              Built For The Real World.
            </h2>
          </div>
          <p className="mt-2 md:mt-0 text-white/70 max-w-sm text-sm">
            Empowering enterprise workflows across document AI, smart mobility, logistics, and spatial awareness.
          </p>
        </div>

        {/* 4-COL EDITORIAL CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {applications.map((app, idx) => {
            const IconComponent = app.icon;
            return (
              <motion.div
                key={app.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group p-8 rounded-3xl bg-white/[0.02] border border-white/18 hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between min-h-[260px] hover:-translate-y-1`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl bg-black border ${app.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-medium text-white mb-2 tracking-tight">
                    {app.title}
                  </h3>

                  <p className="text-white/60 text-xs leading-relaxed">
                    {app.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-[10px] font-mono text-white/40 group-hover:text-white/80 transition-colors">
                  <span>ENTERPRISE READY</span>
                  <span>v4.0</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
