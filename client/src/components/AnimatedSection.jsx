import React from 'react';
import { useInView } from '../hooks/useInView';

export default function AnimatedSection({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const [ref, isInView] = useInView();

  return (
    <Tag
      ref={ref}
      className={`reveal ${isInView ? 'revealed' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
