CREATE TABLE `owner` (
	`id` integer PRIMARY KEY NOT NULL,
	`uid` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `content` (
	`id` integer PRIMARY KEY NOT NULL,
	`rev` integer NOT NULL,
	`live` text NOT NULL,
	`draft` text NOT NULL,
	`previous` text,
	`published_at` integer,
	`updated` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `limits` (
	`key` text PRIMARY KEY NOT NULL,
	`count` integer NOT NULL,
	`expires` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `inquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`area` text NOT NULL,
	`product` text NOT NULL,
	`notes` text NOT NULL,
	`status` text NOT NULL,
	`created` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `inquiry_created` ON `inquiries` (`created`);