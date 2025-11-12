CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`username` text NOT NULL,
	`password` text NOT NULL,
	`createdAt` integer DEFAULT '"2025-11-11T23:43:07.808Z"' NOT NULL,
	`updatedAt` integer DEFAULT '"2025-11-11T23:43:07.808Z"' NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_username_unique` ON `users` (`username`);