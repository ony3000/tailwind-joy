import { Highlight } from "prism-react-renderer";

export default function Code({ code }: { code: string }) {
  return (
    <Highlight code={code} language="tsx" theme={{ plain: {}, styles: [] }}>
      {({ tokens, getTokenProps }) => (
        <code>
          {tokens.map((line, row) => (
            <span key={row}>
              {line.map(
                (token, column) =>
                  !token.empty && (
                    <span key={column} {...getTokenProps({ token })} />
                  ),
              )}
              {row < tokens.length - 1 && "\n"}
            </span>
          ))}
        </code>
      )}
    </Highlight>
  );
}
