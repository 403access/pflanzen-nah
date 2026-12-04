CREATE TABLE `ingest_runs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`started_at` text NOT NULL,
	`finished_at` text,
	`status` text NOT NULL,
	`source_count` integer NOT NULL,
	`mention_count` integer NOT NULL,
	`log` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `legal_references` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`plant_id` integer NOT NULL,
	`source_id` text NOT NULL,
	`instrument` text NOT NULL,
	`provision` text NOT NULL,
	`excerpt` text NOT NULL,
	`note` text NOT NULL,
	`status` text,
	FOREIGN KEY (`plant_id`) REFERENCES `plants`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`source_id`) REFERENCES `sources`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `legal_references_plant_provision_idx` ON `legal_references` (`plant_id`,`source_id`,`provision`);--> statement-breakpoint
CREATE INDEX `legal_references_plant_idx` ON `legal_references` (`plant_id`);--> statement-breakpoint
CREATE TABLE `plant_harvests` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`plant_id` integer NOT NULL,
	`parts` text NOT NULL,
	`time` text NOT NULL,
	`method` text NOT NULL,
	`yield` text NOT NULL,
	`drying` text NOT NULL,
	`storage` text NOT NULL,
	FOREIGN KEY (`plant_id`) REFERENCES `plants`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `plant_harvests_plant_id_unique` ON `plant_harvests` (`plant_id`);--> statement-breakpoint
CREATE INDEX `plant_harvests_plant_idx` ON `plant_harvests` (`plant_id`);--> statement-breakpoint
CREATE TABLE `plant_phases` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`plant_id` integer NOT NULL,
	`key` text NOT NULL,
	`label` text NOT NULL,
	`duration` text NOT NULL,
	`temperature` text NOT NULL,
	`humidity` text NOT NULL,
	`light` text NOT NULL,
	`notes` text NOT NULL,
	`sort_order` integer NOT NULL,
	FOREIGN KEY (`plant_id`) REFERENCES `plants`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `plant_phases_plant_key_idx` ON `plant_phases` (`plant_id`,`key`);--> statement-breakpoint
CREATE INDEX `plant_phases_plant_idx` ON `plant_phases` (`plant_id`);--> statement-breakpoint
CREATE TABLE `plant_sources` (
	`plant_id` integer NOT NULL,
	`source_id` text NOT NULL,
	`fields` text NOT NULL,
	`note` text NOT NULL,
	PRIMARY KEY(`plant_id`, `source_id`),
	FOREIGN KEY (`plant_id`) REFERENCES `plants`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`source_id`) REFERENCES `sources`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `plant_sources_source_idx` ON `plant_sources` (`source_id`);--> statement-breakpoint
CREATE TABLE `plants` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`scientific_name` text NOT NULL,
	`common_name_de` text NOT NULL,
	`common_name_en` text NOT NULL,
	`family` text NOT NULL,
	`genus` text NOT NULL,
	`author` text NOT NULL,
	`synonyms` text NOT NULL,
	`summary` text NOT NULL,
	`description` text NOT NULL,
	`life_form` text NOT NULL,
	`lifecycle` text NOT NULL,
	`height` text NOT NULL,
	`spread` text NOT NULL,
	`growth_rate` text NOT NULL,
	`native_range` text NOT NULL,
	`habitat` text NOT NULL,
	`hardiness_zone` text NOT NULL,
	`climate_zone` text NOT NULL,
	`light` text NOT NULL,
	`temp_min_c` real NOT NULL,
	`temp_optimal_min_c` real NOT NULL,
	`temp_optimal_max_c` real NOT NULL,
	`temp_max_c` real NOT NULL,
	`temp_note` text NOT NULL,
	`humidity` text NOT NULL,
	`soil` text NOT NULL,
	`soil_ph` text NOT NULL,
	`water` text NOT NULL,
	`nutrients` text NOT NULL,
	`indoor_outdoor` text NOT NULL,
	`propagation` text NOT NULL,
	`sowing` text NOT NULL,
	`planting` text NOT NULL,
	`care` text NOT NULL,
	`pruning` text NOT NULL,
	`pests` text NOT NULL,
	`diseases` text NOT NULL,
	`activeCompounds` text NOT NULL,
	`toxicity` text NOT NULL,
	`warnings` text NOT NULL,
	`interestingFacts` text NOT NULL,
	`image_src` text,
	`image_alt` text,
	`image_credit` text,
	`image_license` text,
	`image_license_url` text,
	`image_source_url` text,
	`image_width` integer,
	`image_height` integer,
	`legal_status` text NOT NULL,
	`legal_notes` text NOT NULL,
	`updated_at` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `plants_slug_unique` ON `plants` (`slug`);--> statement-breakpoint
CREATE INDEX `plants_family_idx` ON `plants` (`family`);--> statement-breakpoint
CREATE INDEX `plants_status_idx` ON `plants` (`legal_status`);--> statement-breakpoint
CREATE INDEX `plants_name_idx` ON `plants` (`common_name_de`);--> statement-breakpoint
CREATE TABLE `sources` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`publisher` text NOT NULL,
	`url` text NOT NULL,
	`kind` text NOT NULL,
	`authority` text NOT NULL,
	`description` text NOT NULL,
	`license` text NOT NULL,
	`retrieved_at` text,
	`http_status` integer,
	`content_hash` text,
	`char_count` integer,
	`status` text NOT NULL,
	`mentions` text NOT NULL,
	`error` text
);
--> statement-breakpoint
CREATE INDEX `sources_kind_idx` ON `sources` (`kind`);--> statement-breakpoint
CREATE INDEX `sources_status_idx` ON `sources` (`status`);