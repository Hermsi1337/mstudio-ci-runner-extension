import { Badge } from "@mittwald/flow-remote-react-components";
import type { RunnerStatus } from "@/generated/extension-api";
import { useTranslation } from "@/i18n/react.tsx";

type BadgeColor = "success" | "warning" | "danger" | "neutral" | "blue";

const colors: Partial<Record<RunnerStatus, BadgeColor>> = {
    running: "success",
    starting: "blue",
    creating: "blue",
    stopping: "warning",
    stopped: "neutral",
    error: "danger",
    missing: "warning",
};

export const StatusBadge = ({ status }: { status: RunnerStatus }) => {
    const t = useTranslation();
    return (
        <Badge color={colors[status] ?? "neutral"}>
            {t(`status.${status}`)}
        </Badge>
    );
};
