
import { useEffect, useRef, useState } from "react";
import HistoryParagraph from "../components/HistoryParagraph";

import { historySections } from "../data/historyData";


export default function History() {
  const [selectedSection, setSelectedSection] = useState<
    (typeof historySections)[number] | null
  >(null);

  // Which cards are in view: the index of the first one, and how many fit (3 on desktop).
  const rowRef = useRef<HTMLDivElement>(null);
  const [first, setFirst] = useState(0);
  const [visible, setVisible] = useState(3);
  const total = historySections.length;

  /** Distance from the start of one card to the start of the next. */
  const cardStep = (row: HTMLDivElement) => {
    const [a, b] = Array.from(row.children) as HTMLElement[];
    return b ? b.offsetLeft - a.offsetLeft : row.clientWidth;
  };

  const update = () => {
    const row = rowRef.current;
    if (!row) return;
    const step = cardStep(row);
    setFirst(Math.round(row.scrollLeft / step));
    setVisible(Math.max(1, Math.round(row.clientWidth / step)));
  };

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new ResizeObserver(update);
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const row = rowRef.current;
    if (!row) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: index * cardStep(row), behavior: reduced ? "auto" : "smooth" });
  };

  // One dot per stopping point, e.g. 5 cards shown 3 at a time = 3 stops.
  const stops = Math.max(1, total - visible + 1);

  return (
    <section className="sec">
      <div className="in">
        <p className="eyebrow">History</p>
        <h1 className="h2">The History of Fencing</h1>
        <p className="lead">
          Explore the history, traditions, and evolution of fencing,
          from its ancient origins to the modern sport we know today.
        </p>

        <div className="history-row" ref={rowRef} onScroll={update}>
          {historySections.map((section) => (
            <button
                key={section.id}
                className={`history-card ${
                    selectedSection?.id === section.id ? "selected" : ""
                }`}
                onClick={() =>
                    setSelectedSection(
                    selectedSection?.id === section.id ? null : section
                    )
                }
                >
                <img
                    className={section.imageContain ? "history-image contain" : "history-image"}
                    src={section.image}
                    alt={section.imageAlt}
                />

                <div className="history-content">
                    <h3>{section.title}</h3>
                    <p>{section.summary}</p>
                    <span className="inline-link">Read more →</span>
                </div>
                </button>
          ))}
        </div>
        {visible < total && (
          <div className="history-controls">
            <button type="button" aria-label="Previous sections" disabled={first === 0} onClick={() => goTo(first - 1)}>
              ←
            </button>
            {Array.from({ length: stops }, (_, i) => (
              <button
                key={i}
                type="button"
                className={i === first ? "hero-dot active" : "hero-dot"}
                aria-label={`Go to position ${i + 1} of ${stops}`}
                aria-current={i === first ? "true" : undefined}
                onClick={() => goTo(i)}
              />
            ))}
            <button type="button" aria-label="Next sections" disabled={first >= stops - 1} onClick={() => goTo(first + 1)}>
              →
            </button>
          </div>
        )}
            {selectedSection && (
                <div className="history-expanded">
                    <h2 className="h2">{selectedSection.title}</h2>

                    <div className="history-expanded-content">

                        {selectedSection.paragraphs?.map((paragraph, index) => (
                          <HistoryParagraph
                            key={index}
                            text={paragraph.text}
                            image={paragraph.image}
                            imageAlt={paragraph.imageAlt}
                            imageSide={paragraph.imageSide}
                          />
                        ))}

                        {selectedSection.subsections?.map((subsection) => (
                          <div className="history-subsection" key={subsection.id}>
                            <h3>{subsection.title}</h3>

                            {subsection.paragraphs?.map((paragraph, index) => (
                              <HistoryParagraph
                                key={index}
                                text={paragraph.text}
                                image={paragraph.image}
                                imageAlt={paragraph.imageAlt}
                                imageSide={paragraph.imageSide}
                              />
                            ))}
                          </div>
                        ))}

                    </div>
                </div>
            )}
      </div>
    </section>
  );
}
