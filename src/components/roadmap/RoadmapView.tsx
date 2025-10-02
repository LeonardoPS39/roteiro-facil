"use client";
import React from 'react';
import type { RoadmapItem } from '@/lib/types';
import styles from './RoadmapView.module.css';

export function RoadmapView({ items }: { items: RoadmapItem[] }) {
  return (
    <div className={styles.wrap}>
      {items.map((it, idx) => (
        <section key={idx} className={styles.section}>
          <details open>
            <summary className={styles.topic}>{it.topic}</summary>
            <p className={styles.desc}>{it.description}</p>
            {it.subtopics?.length ? (
              <ul className={styles.sub}>
                {it.subtopics.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            ) : null}
          </details>
        </section>
      ))}
    </div>
  );
}
