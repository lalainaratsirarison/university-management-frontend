import { Badge, Panel } from "@university/ui";
import { studentDate } from "@university/mocks/students/models";
import { SemesterBreakdown, SemesterSummary } from "./ResultTables";
import { reportStatuses, type ReportCard } from "@university/mocks/results/resultModels";

export function ReportPreview({ report, compact = false }: { report: ReportCard; compact?: boolean }) {
  const { scope, result } = report;
  return <section className="ui-stack admin-result-document" aria-label={scope.period + " · " + scope.year}>
    <Panel title={compact ? scope.period + " · " + scope.year : "INEDIT Université"}
      action={<Badge variant={report.status === "published" ? "success" : "default"}>{reportStatuses[report.status]} · V{report.version}</Badge>}>
      {!compact && <p>Bulletin semestriel de démonstration · {scope.period} · {scope.year}</p>}
      <dl className="admin-record-values">
        <div><dt>Étudiant</dt><dd>{result.name} · {result.studentId}</dd></div>
        <div><dt>Formation</dt><dd>{scope.program} · {scope.level}</dd></div>
        <div><dt>Promotion</dt><dd>{[scope.cohort, result.wave, result.group].filter(Boolean).join(" · ")}</dd></div>
        <div><dt>Programme</dt><dd>Version {scope.version}</dd></div>
        <div><dt>Généré le</dt><dd>{studentDate.format(new Date(report.generatedAt))}</dd></div>
        {report.validatedAt && <div><dt>Validé le</dt><dd>{studentDate.format(new Date(report.validatedAt))}</dd></div>}
        {report.publishedAt && <div><dt>Publié le</dt><dd>{studentDate.format(new Date(report.publishedAt))}</dd></div>}
      </dl>
      {report.reason && <p>Motif de révision · {report.reason}</p>}
    </Panel>
    <Panel title="Résultats pédagogiques"><SemesterBreakdown row={result} /></Panel>
    <SemesterSummary row={result} />
  </section>;
}
