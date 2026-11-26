import Image from 'next/image';
import { useState } from 'react';

import { useLanguage } from '@/i18n/LanguageContext';
import { Project, ProjectType } from '@/types';

import { Card, CardContent, CardHeader } from './Card';
import { NextLink } from './NextLink';
import { Button } from './ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from './ui/dialog';

export function ProjectsListCard({
  project
}: {
  project: Project & { type: ProjectType };
}) {
  const { id, img, title, description, link, techStack, type, sourceCode } =
    project;
  const { t } = useLanguage();
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  const isPdfLink = (url: string | undefined): boolean => {
    if (!url) return false;
    return url.toLowerCase().endsWith('.pdf');
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPdfLink(link)) {
      e.preventDefault();
      setIsPdfModalOpen(true);
    }
  };

  const categoryName = t.works.categories[type] || type;

  return (
    <Card className="h-full min-w-0" key={`${type}-${id}`}>
      <CardHeader>
        <Image
          src={img}
          alt={title}
          className="h-full w-full object-cover object-[50%_30%] transition-transform duration-700 ease-out hover:scale-[1.035]"
          width={800}
          height={487}
          loading="lazy"
        />
      </CardHeader>
      <CardContent>
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-primary font-mono text-[10px] tracking-[0.16em]">
              {categoryName.toUpperCase()}
            </span>
            <span className="text-muted-foreground font-mono text-[10px]">
              {String(id).padStart(2, '0')}
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-montserrat text-card-foreground text-xl leading-snug font-semibold tracking-tight">
              {title}
            </h3>
            <p className="text-muted-foreground text-sm leading-7">
              {description}
            </p>
          </div>

          {techStack && (
            <div className="flex flex-col gap-2.5 pt-5">
              <span className="text-muted-foreground font-mono text-[10px] tracking-[0.16em]">
                {t.works.builtWith}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map(({ title: techTitle }) => (
                  <span
                    key={techTitle}
                    className="border-border bg-muted text-foreground rounded-md border px-2 py-1 font-mono text-[10px]"
                  >
                    {techTitle}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-border flex flex-wrap justify-end gap-3 border-t pt-4">
          {sourceCode && (
            <NextLink
              href={sourceCode}
              target="_blank"
              rel="noreferrer"
              variant="blue"
              className="font-mono text-xs"
            >
              {t.works.repository}
            </NextLink>
          )}
          {type !== ProjectType.AUDIOVISUAL && (
            <>
              {isPdfLink(link) ? (
                <Dialog open={isPdfModalOpen} onOpenChange={setIsPdfModalOpen}>
                  <DialogTrigger asChild>
                    <Button variant="secondary">{t.works.viewDocument}</Button>
                  </DialogTrigger>
                  <DialogContent
                    showCloseButton={false}
                    className="flex w-200 flex-col items-center justify-center gap-0 overflow-hidden border-0 p-0 max-[900px]:w-150 max-[600px]:w-[90vw] dark:bg-neutral-900"
                  >
                    <DialogHeader className="sr-only">
                      <DialogTitle>{title}</DialogTitle>
                      <DialogDescription>{description}</DialogDescription>
                    </DialogHeader>
                    <div className="aspect-auto w-full">
                      <iframe
                        title="pdf-viewer"
                        className="inset-0 h-150 w-full"
                        src={link}
                      />
                    </div>
                    <div className="flex h-16 w-full items-center justify-center">
                      <DialogClose asChild>
                        <Button variant="secondary">{t.works.close}</Button>
                      </DialogClose>
                    </div>
                  </DialogContent>
                </Dialog>
              ) : (
                <NextLink
                  aria-label="visit website link"
                  href={link || '#'}
                  target="_blank"
                  variant="secondary"
                  onClick={handleLinkClick}
                  rel="noreferrer"
                  className="font-mono text-xs"
                >
                  {t.works.liveProject}
                </NextLink>
              )}
            </>
          )}
          {type === ProjectType.AUDIOVISUAL && (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary">{t.works.watchVideo}</Button>
              </DialogTrigger>

              <DialogContent
                showCloseButton={false}
                className="flex w-150 flex-col items-center justify-center gap-0 overflow-hidden border-0 p-0 max-[700px]:w-95 max-[400px]:w-full dark:bg-neutral-900"
              >
                <DialogHeader className="sr-only">
                  <DialogTitle>{title}</DialogTitle>
                  <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <div className="aspect-video w-full max-[700px]:w-95 max-[400px]:w-full">
                  <iframe
                    title="video-player"
                    className="inset-0 h-full w-full"
                    src={link}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  />
                </div>
                <div className="flex h-16 w-full items-center justify-center">
                  <DialogClose asChild>
                    <Button variant="secondary">{t.works.close}</Button>
                  </DialogClose>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
