import Seo from './Seo';
import PageIntro from './PageIntro';
import AutoplayVideo from './AutoplayVideo';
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
      <AutoplayVideo
        src="/images/impact-model.mp4"
        hevcSrc="/images/impact-model-hevc.mp4"
        poster="/images/impact-model-poster.jpg"
      />
    </section>
  </div>
);

export default ImpactModel;
