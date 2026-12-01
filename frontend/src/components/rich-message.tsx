import { Fragment, type ReactNode } from 'react';

export function RichMessage({
  message,
  values,
}: {
  message: string;
  values: Record<string, ReactNode>;
}) {
  return message
    .split(/(\{\w+\})/)
    .map((part, index) => (
      <Fragment key={index}>
        {index % 2 ? values[part.slice(1, -1)] : part}
      </Fragment>
    ));
}
