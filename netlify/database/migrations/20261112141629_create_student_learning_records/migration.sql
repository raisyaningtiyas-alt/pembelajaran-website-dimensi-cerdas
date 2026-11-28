CREATE TABLE "dc_attempts" (
	"id" uuid PRIMARY KEY,
	"learner_id" uuid NOT NULL,
	"kind" text NOT NULL,
	"answers" jsonb NOT NULL,
	"review" jsonb,
	"submitted_at" timestamp,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "dc_learners" (
	"id" uuid PRIMARY KEY,
	"session_hash" text NOT NULL UNIQUE,
	"name" text NOT NULL,
	"class_name" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "dc_reflections" (
	"id" uuid PRIMARY KEY,
	"learner_id" uuid NOT NULL,
	"answers" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "dc_attempts" ADD CONSTRAINT "dc_attempts_learner_id_dc_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "dc_learners"("id");--> statement-breakpoint
ALTER TABLE "dc_reflections" ADD CONSTRAINT "dc_reflections_learner_id_dc_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "dc_learners"("id");