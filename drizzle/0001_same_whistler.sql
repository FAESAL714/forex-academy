CREATE TABLE `ai_chat_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`lessonId` int,
	`userMessage` text NOT NULL,
	`aiResponse` text NOT NULL,
	`messageType` enum('concept_explanation','quiz_help','trading_analysis','general_question') NOT NULL,
	`isHelpful` boolean,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ai_chat_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `badges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`code` varchar(100) NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`badgeType` enum('milestone','achievement','skill','challenge') NOT NULL,
	`iconUrl` varchar(500),
	`unlockCriteria` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `badges_id` PRIMARY KEY(`id`),
	CONSTRAINT `badges_code_unique` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `certificates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`certificateType` enum('beginner_completion','intermediate_completion','advanced_completion','institutional_completion','professional_mastery') NOT NULL,
	`level` enum('beginner','intermediate','advanced','institutional'),
	`certificateCode` varchar(50) NOT NULL,
	`issuedDate` timestamp DEFAULT (now()),
	`finalScore` decimal(5,2) NOT NULL,
	`totalLessonsCompleted` int NOT NULL,
	`averageQuizScore` decimal(5,2) NOT NULL,
	`isPublic` boolean DEFAULT false,
	`shareUrl` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `certificates_id` PRIMARY KEY(`id`),
	CONSTRAINT `certificates_certificateCode_unique` UNIQUE(`certificateCode`)
);
--> statement-breakpoint
CREATE TABLE `learning_schedules` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`scheduleType` enum('daily','weekly') NOT NULL,
	`dayOfWeek` int,
	`assignedLessons` json,
	`assignedMissions` json,
	`suggestedStartTime` varchar(5),
	`estimatedDuration` int,
	`isCompleted` boolean DEFAULT false,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `learning_schedules_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lessons` (
	`id` int AUTO_INCREMENT NOT NULL,
	`code` varchar(50) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`level` enum('beginner','intermediate','advanced','institutional') NOT NULL,
	`unitNumber` int NOT NULL,
	`lessonNumber` int NOT NULL,
	`contentText` text,
	`videoUrl` varchar(500),
	`videoStorageKey` varchar(255),
	`objectives` json,
	`prerequisites` json,
	`commonMistakes` text,
	`practicalTask` text,
	`chartExample` varchar(500),
	`arabicResources` json,
	`hasQuiz` boolean DEFAULT true,
	`quizType` enum('multiple_choice','scenario','mixed') DEFAULT 'mixed',
	`passingScore` int DEFAULT 70,
	`estimatedDuration` int,
	`difficulty` enum('easy','medium','hard') DEFAULT 'medium',
	`orderIndex` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `lessons_id` PRIMARY KEY(`id`),
	CONSTRAINT `lessons_code_unique` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`type` enum('lesson_reminder','mission_reminder','achievement_unlocked','quiz_result','certificate_earned','system_update') NOT NULL,
	`title` varchar(255) NOT NULL,
	`message` text,
	`relatedLessonId` int,
	`relatedMissionId` int,
	`isRead` boolean DEFAULT false,
	`readAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `performance_analytics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`totalLessonsCompleted` int DEFAULT 0,
	`averageLessonScore` decimal(5,2) DEFAULT '0',
	`averageQuizScore` decimal(5,2) DEFAULT '0',
	`totalTrades` int DEFAULT 0,
	`winningTrades` int DEFAULT 0,
	`losingTrades` int DEFAULT 0,
	`winRate` decimal(5,2) DEFAULT '0',
	`profitFactor` decimal(10,4) DEFAULT '0',
	`totalProfit` decimal(15,2) DEFAULT '0',
	`maxDrawdown` decimal(5,2) DEFAULT '0',
	`averageRiskRewardRatio` decimal(5,2) DEFAULT '0',
	`sharpeRatio` decimal(5,2) DEFAULT '0',
	`totalStudyHours` int DEFAULT 0,
	`missionsCompleted` int DEFAULT 0,
	`currentStreak` int DEFAULT 0,
	`lastUpdated` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `performance_analytics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `quiz_questions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`lessonId` int NOT NULL,
	`questionText` text NOT NULL,
	`questionType` enum('multiple_choice','scenario','true_false') NOT NULL,
	`options` json,
	`scenarioDescription` text,
	`correctAnswer` text,
	`answerExplanation` text,
	`orderIndex` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `quiz_questions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `resources_library` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`url` varchar(500) NOT NULL,
	`resourceType` enum('article','video','book','course','podcast','tool') NOT NULL,
	`language` varchar(10) DEFAULT 'ar',
	`difficulty` enum('easy','medium','hard') DEFAULT 'medium',
	`relatedLessons` json,
	`author` varchar(255),
	`isFree` boolean DEFAULT true,
	`rating` decimal(3,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `resources_library_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `trading_missions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`missionType` enum('daily','weekly','lesson_based') NOT NULL,
	`difficulty` enum('easy','medium','hard') DEFAULT 'medium',
	`requiredTrades` int DEFAULT 1,
	`targetProfitPercentage` decimal(5,2),
	`minWinRate` decimal(5,2),
	`experienceReward` int DEFAULT 100,
	`badgeReward` varchar(100),
	`startDate` datetime NOT NULL,
	`endDate` datetime NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `trading_missions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `trading_simulations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`lessonId` int,
	`missionId` int,
	`currencyPair` varchar(10) NOT NULL,
	`tradeType` enum('buy','sell') NOT NULL,
	`entryPrice` decimal(10,5) NOT NULL,
	`exitPrice` decimal(10,5),
	`lotSize` decimal(10,5) NOT NULL,
	`leverage` int DEFAULT 1,
	`stopLoss` decimal(10,5),
	`takeProfit` decimal(10,5),
	`status` enum('open','closed','cancelled') DEFAULT 'open',
	`profitLoss` decimal(15,2) DEFAULT '0',
	`profitLossPercentage` decimal(5,2) DEFAULT '0',
	`entryTime` datetime NOT NULL,
	`exitTime` datetime,
	`decisionQuality` enum('excellent','good','fair','poor'),
	`aiAnalysis` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `trading_simulations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_badges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`badgeId` int NOT NULL,
	`unlockedAt` timestamp DEFAULT (now()),
	CONSTRAINT `user_badges_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_lesson_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`lessonId` int NOT NULL,
	`isCompleted` boolean DEFAULT false,
	`completedAt` timestamp,
	`quizAttempts` int DEFAULT 0,
	`bestQuizScore` decimal(5,2) DEFAULT '0',
	`lastQuizScore` decimal(5,2) DEFAULT '0',
	`lastQuizDate` timestamp,
	`practicalTaskCompleted` boolean DEFAULT false,
	`practicalTaskScore` decimal(5,2) DEFAULT '0',
	`timeSpentMinutes` int DEFAULT 0,
	`userNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_lesson_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_mission_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`missionId` int NOT NULL,
	`isCompleted` boolean DEFAULT false,
	`completedAt` timestamp,
	`totalTrades` int DEFAULT 0,
	`winningTrades` int DEFAULT 0,
	`totalProfit` decimal(15,2) DEFAULT '0',
	`achievedWinRate` decimal(5,2) DEFAULT '0',
	`experienceEarned` int DEFAULT 0,
	`badgesEarned` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_mission_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `currentLevel` enum('beginner','intermediate','advanced','institutional') DEFAULT 'beginner';--> statement-breakpoint
ALTER TABLE `users` ADD `totalProgressPercentage` decimal(5,2) DEFAULT '0';--> statement-breakpoint
ALTER TABLE `users` ADD `accountBalance` decimal(15,2) DEFAULT '10000';--> statement-breakpoint
ALTER TABLE `users` ADD `totalTradingProfit` decimal(15,2) DEFAULT '0';--> statement-breakpoint
ALTER TABLE `users` ADD `winRate` decimal(5,2) DEFAULT '0';--> statement-breakpoint
ALTER TABLE `users` ADD `completedLessons` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `users` ADD `totalLessons` int DEFAULT 68;--> statement-breakpoint
ALTER TABLE `users` ADD `certificatesEarned` int DEFAULT 0;