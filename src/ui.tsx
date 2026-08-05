import React from "react";

type Styleable = {
  children?: React.ReactNode;
  style?: React.CSSProperties;
};

type TextProps = Styleable & {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  color?: "secondary" | string;
  weight?: "normal" | "medium" | "bold" | number | string;
};

const tokens = {
  bg: "#f8fafc",
  cardBg: "#ffffff",
  inputBg: "#ffffff",
  fg: "#0f172a",
  primaryFg: "#0f172a",
  secondaryFg: "#64748b",
  borderSubtle: "#e2e8f0",
  accentBg: "#dbeafe",
  accentFg: "#2563eb",
};

const textSize: Record<string, number> = { xs: 12, sm: 13, md: 14, lg: 16, xl: 24 };
const textWeight: Record<string, React.CSSProperties["fontWeight"]> = {
  normal: 400,
  medium: 600,
  bold: 700,
};

export function useHostTheme() {
  return { tokens };
}

export function Card({ children, style }: Styleable & { size?: "sm" }) {
  return (
    <section
      style={{
        background: tokens.cardBg,
        border: `1px solid ${tokens.borderSubtle}`,
        borderRadius: 12,
        ...style,
      }}
    >
      {children}
    </section>
  );
}

export function CardBody({ children, style }: Styleable) {
  return <div style={{ padding: 16, ...style }}>{children}</div>;
}

export function H1({ children, style }: Styleable) {
  return <h1 style={{ margin: 0, fontSize: 24, lineHeight: 1.2, ...style }}>{children}</h1>;
}

export function Text({ children, style, size = "md", color, weight = "normal" }: TextProps) {
  const resolvedColor = color === "secondary" ? tokens.secondaryFg : color || tokens.fg;
  const resolvedWeight = typeof weight === "string" ? textWeight[weight] ?? weight : weight;
  return (
    <span
      style={{
        display: "block",
        color: resolvedColor,
        fontSize: textSize[size] ?? textSize.md,
        lineHeight: 1.45,
        fontWeight: resolvedWeight,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export function Stack({ children, style, gap = 8 }: Styleable & { gap?: number }) {
  return <div style={{ display: "flex", flexDirection: "column", gap, ...style }}>{children}</div>;
}

export function Row({ children, style, gap = 8 }: Styleable & { gap?: number }) {
  return <div style={{ display: "flex", flexDirection: "row", gap, ...style }}>{children}</div>;
}

export function Grid({ children, style, columns = 2, gap = 8 }: Styleable & { columns?: number; gap?: number }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const pillTone: Record<string, { bg: string; fg: string; border: string }> = {
  danger: { bg: "#fef2f2", fg: "#991b1b", border: "#fecaca" },
  warning: { bg: "#fffbeb", fg: "#92400e", border: "#fde68a" },
  success: { bg: "#f0fdf4", fg: "#166534", border: "#bbf7d0" },
  info: { bg: "#eff6ff", fg: "#1d4ed8", border: "#bfdbfe" },
  neutral: { bg: "#f8fafc", fg: "#475569", border: tokens.borderSubtle },
};

export function Pill({ children, style, tone = "neutral" }: Styleable & { size?: "sm"; tone?: string }) {
  const colors = pillTone[tone] ?? pillTone.neutral;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        width: "fit-content",
        padding: "2px 8px",
        borderRadius: 999,
        border: `1px solid ${colors.border}`,
        background: colors.bg,
        color: colors.fg,
        fontSize: 12,
        lineHeight: "18px",
        fontWeight: 600,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  style,
  onClick,
  variant = "primary",
}: Styleable & {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  variant?: "primary" | "secondary" | string;
  size?: "sm" | string;
}) {
  const isSecondary = variant === "secondary";
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        appearance: "none",
        border: `1px solid ${isSecondary ? tokens.borderSubtle : tokens.accentFg}`,
        borderRadius: 8,
        background: isSecondary ? tokens.cardBg : tokens.accentFg,
        color: isSecondary ? tokens.fg : "#ffffff",
        padding: "7px 11px",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
        ...style,
      }}
    >
      {children}
    </button>
  );
}
