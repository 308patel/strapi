import type { Schema, Struct } from '@strapi/strapi';

export interface LinksLinks extends Struct.ComponentSchema {
  collectionName: 'components_links_links';
  info: {
    displayName: 'Links';
  };
  attributes: {
    abouts: Schema.Attribute.Relation<'oneToMany', 'api::about.about'>;
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    authors: Schema.Attribute.Relation<'oneToMany', 'api::author.author'>;
    categories: Schema.Attribute.Relation<
      'oneToMany',
      'api::category.category'
    >;
    globals: Schema.Attribute.Relation<'oneToMany', 'api::global.global'>;
    responses: Schema.Attribute.Relation<'oneToMany', 'api::response.response'>;
  };
}

export interface SharedEngagementModel extends Struct.ComponentSchema {
  collectionName: 'components_shared_engagement_models';
  info: {
    displayName: 'EngagementModel';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
    title: Schema.Attribute.String;
  };
}

export interface SharedHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_heroes';
  info: {
    displayName: 'Hero';
    icon: 'rocket';
  };
  attributes: {
    descr: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          fontSizes: '12,14,16,18,20,24,28, 30,32,36,38, 40, 42';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
    description1: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    logo: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    tech: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedHeroHomePage extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_home_pages';
  info: {
    displayName: 'HeroHomePage';
    icon: 'house';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedHomeBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_banners';
  info: {
    displayName: 'HomeBanner';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedMultiple extends Struct.ComponentSchema {
  collectionName: 'components_shared_multiples';
  info: {
    displayName: 'multiple';
  };
  attributes: {
    first: Schema.Attribute.Component<'shared.our-process', true>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedOurProcess extends Struct.ComponentSchema {
  collectionName: 'components_shared_our_processes';
  info: {
    displayName: 'OurProcess';
  };
  attributes: {
    description: Schema.Attribute.Text;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedOurProjects extends Struct.ComponentSchema {
  collectionName: 'components_shared_our_projects';
  info: {
    displayName: 'Our_Projects';
  };
  attributes: {
    description: Schema.Attribute.String;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    project_details: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedOurServices extends Struct.ComponentSchema {
  collectionName: 'components_shared_our_services';
  info: {
    displayName: 'our_services';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
    title: Schema.Attribute.String;
  };
}

export interface SharedOverview extends Struct.ComponentSchema {
  collectionName: 'components_shared_overviews';
  info: {
    displayName: 'Overview';
    icon: 'apps';
  };
  attributes: {
    client_text: Schema.Attribute.String;
    clients: Schema.Attribute.String;
    expert_text: Schema.Attribute.String;
    experts: Schema.Attribute.String;
    hours: Schema.Attribute.String;
    hours_text: Schema.Attribute.String;
    project_text: Schema.Attribute.String;
    projects: Schema.Attribute.String;
  };
}

export interface SharedProjectDetails extends Struct.ComponentSchema {
  collectionName: 'components_shared_project_details';
  info: {
    displayName: 'Project details';
    icon: 'stack';
  };
  attributes: {
    experienced_developers: Schema.Attribute.String & Schema.Attribute.Required;
    experienced_developers_text: Schema.Attribute.String &
      Schema.Attribute.Required;
    hr_exp: Schema.Attribute.String & Schema.Attribute.Required;
    hr_exp_text: Schema.Attribute.String & Schema.Attribute.Required;
    project_completed: Schema.Attribute.String & Schema.Attribute.Required;
    projects_completed_text: Schema.Attribute.String &
      Schema.Attribute.Required;
  };
}

export interface SharedProjects extends Struct.ComponentSchema {
  collectionName: 'components_shared_projects';
  info: {
    displayName: 'Projects';
  };
  attributes: {
    projects: Schema.Attribute.Component<'shared.rich-text', false>;
    Title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedReviews extends Struct.ComponentSchema {
  collectionName: 'components_shared_reviews';
  info: {
    displayName: 'reviews';
  };
  attributes: {
    city: Schema.Attribute.String;
    clientName: Schema.Attribute.String & Schema.Attribute.Required;
    date: Schema.Attribute.DateTime;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    Reviews: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
    stars: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
        },
        number
      >;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    jodit: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SharedSpecialization extends Struct.ComponentSchema {
  collectionName: 'components_shared_specializations';
  info: {
    displayName: 'Specialization';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    technology: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedWhyHire extends Struct.ComponentSchema {
  collectionName: 'components_shared_why_hires';
  info: {
    displayName: 'WhyHire';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
    question: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedWhyInnvonix extends Struct.ComponentSchema {
  collectionName: 'components_shared_why_innvonixes';
  info: {
    displayName: 'WhyInnvonix';
  };
  attributes: {
    why_innvonix: Schema.Attribute.Text &
      Schema.Attribute.CustomField<
        'plugin::jodit-editor.jodit',
        {
          buttons: 'source, bold, italic, underline, strikethrough, superscript, subscript, eraser, font, fontsize, brush, paragraph, classSpan, |, ul, ol, indent, outdent, left, center, right, justify, |, link, unlink, strapiMedia, image, file, video, table, hr, symbols, lineHeight, |, copy, cut, paste, copyformat, selectall, undo, redo, fullsize, print, preview, find, spellcheck, about';
          fonts: '';
          height: 400;
          readonly: false;
          toolbar: true;
          webp: '';
        }
      >;
  };
}

export interface SharedWhyTechnology extends Struct.ComponentSchema {
  collectionName: 'components_shared_why_technologies';
  info: {
    displayName: 'WhyTechnology';
    icon: 'twitter';
  };
  attributes: {
    whyhire: Schema.Attribute.Component<'shared.why-hire', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'links.links': LinksLinks;
      'shared.engagement-model': SharedEngagementModel;
      'shared.hero': SharedHero;
      'shared.hero-home-page': SharedHeroHomePage;
      'shared.home-banner': SharedHomeBanner;
      'shared.media': SharedMedia;
      'shared.multiple': SharedMultiple;
      'shared.our-process': SharedOurProcess;
      'shared.our-projects': SharedOurProjects;
      'shared.our-services': SharedOurServices;
      'shared.overview': SharedOverview;
      'shared.project-details': SharedProjectDetails;
      'shared.projects': SharedProjects;
      'shared.quote': SharedQuote;
      'shared.reviews': SharedReviews;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'shared.specialization': SharedSpecialization;
      'shared.why-hire': SharedWhyHire;
      'shared.why-innvonix': SharedWhyInnvonix;
      'shared.why-technology': SharedWhyTechnology;
    }
  }
}
