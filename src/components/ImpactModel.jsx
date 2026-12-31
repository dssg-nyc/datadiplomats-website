import Seo from './Seo';
import PageIntro from './PageIntro';
import './ImpactModel.css';

const ImpactModel = () => (
  <div className="impact-model-page">
    <Seo
      title="Our impact model | Data Diplomats"
      description="Our impact model"
      type="website"
      name="Our impact model"
    />

    <PageIntro eyebrow="Social Innovation" title="Our impact model" />

    <section className="impact-model-video" aria-label="Our impact model video">
      <video
        controls
        playsInline
        preload="metadata"
        poster="/images/impact-model-poster.jpg"
        width="1920"
        height="1080"
      >
        <source src="/images/impact-model.mp4" type="video/mp4" />
        <a href="/images/impact-model.mp4">Download the video</a>
      </video>
    </section>
  </div>
);

export default ImpactModel;
