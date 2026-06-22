import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HOME_APPLICATION_STEPS } from '../../constants/home-content';
import SectionHeader from '../shared/SectionHeader';
import { StaggerGrid, StaggerItem } from '../shared/AnimateIn';

export default function ApplicationRoadmap() {
  return (
    <section className="border-t border-slate-200/80 bg-section-light py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            align="left"
            eyebrow="Application process"
            title="How to claim state tourism subsidies"
            subtitle="The sequence below applies across India — specific nodal agencies, forms, and deadlines differ by state. We manage the correct workflow for your project."
            className="mb-0"
          />
          <Link
            to="/state-tourism-policies"
            className="btn-ghost inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm"
          >
            State-specific guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {HOME_APPLICATION_STEPS.map((step) => (
            <StaggerItem key={step.step}>
              <motion.div
                whileHover={{ y: -3 }}
                className="card-premium card-accent-top group relative h-full rounded-xl p-5 sm:p-6"
              >
                <div className="absolute right-4 top-3 text-5xl font-black text-slate-100 transition group-hover:text-[#f5f2ed]">
                  {String(step.step).padStart(2, '0')}
                </div>
                <span className="relative mb-3 inline-block rounded-md bg-[#0f1623] px-2.5 py-1 text-xs font-bold text-[#c9a96e]">
                  Step {step.step}
                </span>
                <h3 className="relative mb-2 font-bold text-slate-900">{step.title}</h3>
                <p className="relative text-sm leading-relaxed text-slate-500">{step.desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
