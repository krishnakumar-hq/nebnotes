'use client';


import React from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { gradeCatalog } from '../../lib/gradeCatalog';
import { ChevronRight, ArrowRight, ArrowLeft } from 'lucide-react';

export default function GradesPage() {
  const grades = gradeCatalog.getGrades();

  return (
    <div className="neb-grade-page">
      <div className="neb-grade-page__topbar">
        <Link prefetch={false}
          href="/"
          className="neb-link inline-flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <Breadcrumb items={[{ label: 'Grades & Curriculum' }]} />

      <div className="neb-card neb-grade-page__hero neb-grade-page__directory-hero">
        <span className="neb-grade-page__kicker">
          Nepal National Curriculum
        </span>
        <h1 className="neb-grade-page__title">
          Curriculum Standards: Grades 6 to 12
        </h1>
        <p className="neb-grade-page__description">
          Comprehensive curriculum libraries, CDC specification charts, verified chapter notes, textbook solutions, and examination practice sets organized by grade.
        </p>
      </div>

      <div className="neb-grade-page__grid neb-grade-page__directory-grid">
        {grades.map((g) => {
          const subjects = gradeCatalog.getSubjects(g.id);
          return (
            <Link prefetch={false}
              key={g.id}
              href={`/grades/${g.id}`}
              className="neb-card neb-card--interactive neb-grade-page__directory-card grade-directory-card group"
            >
              <div className="space-y-3">
                <div className="neb-grade-page__card-header">
                  <span className="neb-grade-page__code">
                    {g.level}
                  </span>
                  <span className="font-nepali neb-grade-page__card-title-nepali">
                    {g.nepaliName}
                  </span>
                </div>
                <h2 className="neb-grade-page__card-title">
                  {g.name}
                </h2>
                <p className="neb-grade-page__card-description">
                  {g.description}
                </p>

                <div className="pt-2">
                  <span className="neb-grade-page__label">
                    Prescribed Subjects ({subjects.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {subjects.slice(0, 4).map((s) => (
                      <span
                        key={s.id}
                        className="neb-grade-page__subject-chip"
                      >
                        {s.name}
                      </span>
                    ))}
                    {subjects.length > 4 && (
                      <span className="neb-grade-page__subject-chip neb-grade-page__subject-chip--muted">
                        +{subjects.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="neb-grade-page__card-footer">
                <span>Explore {g.name}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
