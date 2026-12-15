import { useState } from "react";
import { facts, bio, yearsFencing, yearsTeaching, masterPhotos } from "../data/masterData"

export default function Master() {
  return (
    <>
    <section className="sec">
      <div className="in master">
        <div>
          <p className="eyebrow">The Master</p>
          <h1 className="h2">Maître Bac Tau</h1>
          <p className="lead">
            Maître Bac has been fencing for {yearsFencing} years and teaching for {yearsTeaching}. A former
            olympic fencing instructor, they now focus on helping
            people of all ages fall in love with the sport.
          </p>
          <p className="lead">
            Their classes are patient, clear and full of good humour. Beginners learn safely and
            quickly, kids stay engaged, and competitors get honest, detailed feedback.
          </p>
          <div className="facts">
            {facts.map((f) => (
              <div key={f.label} className={Array.isArray(f.value) ? "fact-tall" : undefined}>
                <p className="lbl">{f.label}</p>
                {Array.isArray(f.value) ? (
                  <ul className="facts-list">
                    {f.value.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{f.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
        <MasterPhotos />
      </div>
    </section>
    <Biography />
    </>
  );
}



function Biography() {
  return (
    <section className="sec bio">
      <div className="in">
        <h2 className="h3">A Brief Biography of Maître Bac</h2>
        {bio.map((p, i) => (
          <p key={i} className="lead">{p}</p>
        ))}
      </div>
    </section>
  );
}

/** The master's photos, one at a time, with previous/next buttons over the bottom of the photo. */
function MasterPhotos() {
  const [i, setI] = useState(0);
  const photo = masterPhotos[i];
  const step = (dir: 1 | -1) => setI((n) => (n + dir + masterPhotos.length) % masterPhotos.length);
  return (
    <div className="master-photos">
      <img
        className="master-photo"
        src={`${import.meta.env.BASE_URL}images/master/${photo.file}`}
        alt={photo.alt}
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
      {masterPhotos.length > 1 && (
        <div className="master-photos-bar">
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)}>←</button>
          <span aria-live="polite">{i + 1} / {masterPhotos.length}</span>
          <button type="button" aria-label="Next photo" onClick={() => step(1)}>→</button>
        </div>
      )}
    </div>
  );
}
