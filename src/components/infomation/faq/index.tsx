import styles from './style.module.scss';

interface FaqProps {
  items: any;
}

const Faq: React.FC<FaqProps> = ({ items }) => {
  return (
    <section className={`container-fluid ${styles['ask_questions']}`}>
      <article>
        <div className={styles.title}>{items?.title}</div>
        {items.items.map((qa: any, index: number) => (
          <div key={index}>
            <span className={styles.question}>: {qa.question}</span>
            <p className={styles.answer}>: {qa.answer}</p>
          </div>
        ))}
      </article>
    </section>
  );
};

export default Faq;
