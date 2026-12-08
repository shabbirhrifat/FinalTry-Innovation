import { Check } from "lucide-react";
import { sdlcSteps } from "@/lib/development-process";
import DevelopmentInfographic from "./DevelopmentInfographic";
import TimelineProgress from "./TimelineProgress";
import styles from "./DevelopmentWorkflow.module.css";

export default function DevelopmentWorkflow() {
  return (
    <div className={styles.timeline} data-development-timeline>
      <TimelineProgress />
      <ol className={styles.stages} role="list" aria-label="Software development stages">
        {sdlcSteps.map(({ id, title, workflow }, index) => {
          const number = String(index + 1).padStart(2, "0");

          return (
            <li id={`process-${id}`} key={id} className={styles.stage} data-timeline-stage>
              <span className={styles.node} data-timeline-node aria-hidden="true">
                <span className={styles.nodeNumber}>{number}</span>
                <Check className={styles.nodeCheck} />
              </span>
              <div className={styles.copy}>
                <p className={styles.stepLabel}>Step {number}</p>
                <h3 className={styles.title}>{workflow.title ?? title}</h3>
                <p className={styles.description}>{workflow.description}</p>
                <ul className={styles.activities} role="list" aria-label="Key activities">
                  {workflow.activities.map((activity) => <li key={activity}>{activity}</li>)}
                </ul>
              </div>
              <DevelopmentInfographic stage={id} />
            </li>
          );
        })}
      </ol>
      <div className={styles.finish} data-timeline-stage>
        <span className={styles.node} data-timeline-node aria-hidden="true">
          <Check className={styles.finishCheck} />
        </span>
        <p className={styles.stepLabel}>From Idea to Reality</p>
      </div>
    </div>
  );
}
