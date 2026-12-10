import React from 'react';

interface SequentialTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  dir?: 'rtl' | 'ltr';
}

/**
 * Splits text by words (never breaking Arabic ligatures) so GSAP can reveal words sequentially.
 */
export const SequentialText: React.FC<SequentialTextProps> = ({
  text,
  className = '',
  wordClassName = 'seq-word',
  as: Tag = 'span',
  dir,
}) => {
  const words = text.trim().split(/\s+/);

  return (
    <Tag className={className} dir={dir}>
      {words.map((word, idx) => (
        <React.Fragment key={idx}>
          <span className="inline-block overflow-hidden align-top py-0.5">
            <span className={`${wordClassName} inline-block will-change-transform`}>
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
};
