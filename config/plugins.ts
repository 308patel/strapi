import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
    //     ckeditor: {
    //         enabled: true,
    //         config:{
    //             font:[10,12,14,16,18,20,22,24,26,28,30,32,34,36]
    //         }
    //   },
    'jodit-editor': {
        enabled: true,
        resolve: 'src/plugins/strapi-plugin-jodit-editor'

    },
    'preview-button': {
        enabled: true,
        config: {}
    },
    'documentation': {
        enabled: true,
        config: {
            openapi: '3.0.0',
            info: {
                version: '1.0.0',
                title: 'My API',
            },
            servers: [
                {
                    url: 'http://localhost:1337/admin/plugins/documentation',
                    description: 'Development server'
                }
            ]
        },

    },
    // upload: {
    //     config: {
    //         provider: 'aws-s3',
    //         providerOptions: {
    //             credentials: {
    //                 accessKeyId: env('AWS_ACCESS_KEY_ID'),
    //                 secretAccessKey: env('AWS_ACCESS_SECRET'),
    //             },
    //             region: env('AWS_REGION'),
    //             params: {
    //                 Bucket: env('AWS_BUCKET_NAME'),
    //             },
    //         },
    //     },
    // },
'tiptap-editor': {
  config: {
    presets: {
      minimal: {
        bold: true,
        italic: true,
        link: true,
        history: true,
      },

      standard: {
        bold: true,
        italic: true,
        strike: true,
        underline: true,
        heading: {
          levels: [1, 2, 3, 4],
        },
        bulletList: true,
        orderedList: true,
        blockquote: true,
        link: true,
        horizontalRule: true,
        history: true,
        textAlign: true,
      },

      full: {
        bold: true,
        italic: true,
        strike: true,
        underline: true,
        code: true,
        codeBlock: true,
        blockquote: true,
        bulletList: true,
        orderedList: true,
        hardBreak: true,
        horizontalRule: true,
        history: true,
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
        },
        link: true,
        table: true,
        textAlign: true,
        superscript: true,
        subscript: true,
        textColor: true,
        highlightColor: true,
        mediaLibrary: true,
      },
    },
  },
},
});

export default config;
