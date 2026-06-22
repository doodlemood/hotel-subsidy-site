import {
  ContentH2,
  ContentH3,
  ContentP,
  ContentList,
  InfoTable,
  Callout,
} from './ContentSection';

export default function BlogContent({ sections }) {
  return (
    <>
      {sections.map((section, i) => {
        switch (section.type) {
          case 'h2':
            return <ContentH2 key={i}>{section.content}</ContentH2>;
          case 'h3':
            return <ContentH3 key={i}>{section.content}</ContentH3>;
          case 'p':
            return <ContentP key={i}>{section.content}</ContentP>;
          case 'list':
            return <ContentList key={i} items={section.items} />;
          case 'table':
            return <InfoTable key={i} headers={section.headers} rows={section.rows} />;
          case 'callout':
            return (
              <Callout key={i} variant={section.variant ?? 'info'}>
                {section.content}
              </Callout>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
