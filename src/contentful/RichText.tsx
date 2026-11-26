import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import {
  BLOCKS,
  Block,
  INLINES,
  Inline,
  MARKS,
  Document as RichTextDocument
} from '@contentful/rich-text-types';
import Image from 'next/image';

import { NextLink } from '@/components/NextLink';

type RichTextProps = {
  document: RichTextDocument | null;
};

function RichText({ document }: RichTextProps) {
  const options = {
    renderMark: {
      [MARKS.CODE]: (text: React.ReactNode) => (
        <code className="border-border bg-muted text-foreground rounded border px-1.5 py-0.5 font-mono text-[0.9em]">
          {text}
        </code>
      )
    },
    renderNode: {
      [BLOCKS.EMBEDDED_ASSET]: (node: Block | Inline) => {
        const { file, title, description } = node.data.target.fields;
        const isVideo = file.contentType?.includes('video');
        const baseUrl = isVideo
          ? 'https://videos.ctfassets.net'
          : 'https://images.ctfassets.net';
        const imageUrl = new URL(file.url, baseUrl);

        return (
          <figure className="m-2 w-fit nth-of-type-[1]:float-left nth-of-type-[1]:w-2xs nth-of-type-[2]:w-3/5 nth-of-type-[3]:float-right nth-of-type-[3]:w-1/3 nth-of-type-[4]:w-2/3 max-[700px]:nth-of-type-[1]:float-none max-[700px]:nth-of-type-[3]:float-none max-[700px]:nth-of-type-[3]:w-2/3">
            {isVideo ? (
              <video src={imageUrl.toString()} controls className="rounded" />
            ) : (
              <Image
                src={imageUrl.toString()}
                width={file.details.image.width}
                height={file.details.image.height}
                alt={title || 'Embedded Asset'}
                className="rounded"
                loading="eager"
              />
            )}
            {description && (
              <figcaption className="my-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                {description}
              </figcaption>
            )}
          </figure>
        );
      },

      [BLOCKS.PARAGRAPH]: (node: Block | Inline, children: React.ReactNode) => {
        return (
          <p className="text-muted-foreground mb-6 text-[15px] leading-8">
            {children}
          </p>
        );
      },
      [BLOCKS.HEADING_4]: (node: Block | Inline, children: React.ReactNode) => {
        return (
          <h2 className="font-montserrat text-foreground mt-10 mb-4 text-2xl font-semibold">
            {children}
          </h2>
        );
      },
      [BLOCKS.QUOTE]: (node: Block | Inline, children: React.ReactNode) => {
        return (
          <blockquote className="border-primary bg-muted text-foreground my-8 border-l-2 px-5 py-4 [&>p:first-child]:m-0">
            {children}
          </blockquote>
        );
      },
      [INLINES.HYPERLINK]: (
        node: Block | Inline,
        children: React.ReactNode
      ) => {
        const url: string = node.data.uri;

        return (
          <NextLink
            href={url}
            target="_blank"
            className="text-primary decoration-primary/30 hover:text-foreground font-medium underline underline-offset-4"
          >
            {children}
          </NextLink>
        );
      }
    }
  };
  if (!document) {
    return null;
  }

  return (
    <div className="text-muted-foreground [&_pre]:border-border [&_pre]:bg-card [&_pre]:text-card-foreground max-w-none text-[15px] leading-8 [&_pre]:my-7 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:p-5 [&_pre]:font-mono [&_pre]:text-sm [&_pre]:leading-7">
      {documentToReactComponents(document, options)}
    </div>
  );
}

export default RichText;
