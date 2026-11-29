CREATE TABLE `orders` (
	`id` varchar(32) NOT NULL,
	`customerName` varchar(160) NOT NULL,
	`phone` varchar(32) NOT NULL,
	`city` varchar(100) NOT NULL,
	`address` text NOT NULL,
	`instructions` text,
	`subtotal` int NOT NULL,
	`deliveryFee` int NOT NULL,
	`total` int NOT NULL,
	`paymentMethod` varchar(64) NOT NULL DEFAULT 'cash_on_delivery',
	`status` enum('Pending','Confirmed','Preparing','Shipped','Delivered','Cancelled') NOT NULL DEFAULT 'Pending',
	`items` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` varchar(64) NOT NULL,
	`slug` varchar(128) NOT NULL,
	`name` varchar(160) NOT NULL,
	`price` int NOT NULL,
	`compareAt` int,
	`description` text NOT NULL,
	`colors` text NOT NULL,
	`stock` int NOT NULL DEFAULT 0,
	`category` varchar(100) NOT NULL,
	`tags` text NOT NULL,
	`images` text NOT NULL,
	`featured` int NOT NULL DEFAULT 0,
	`newArrival` int NOT NULL DEFAULT 0,
	`bestSeller` int NOT NULL DEFAULT 0,
	`available` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `products_id` PRIMARY KEY(`id`),
	CONSTRAINT `products_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `storeSettings` (
	`key` varchar(64) NOT NULL,
	`value` text NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `storeSettings_key` PRIMARY KEY(`key`)
);
