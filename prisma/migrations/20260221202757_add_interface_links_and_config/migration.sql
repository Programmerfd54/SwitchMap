-- CreateTable
CREATE TABLE "device" (
    "id" BIGSERIAL NOT NULL,
    "name" VARCHAR(50),
    "ip" VARCHAR(255),
    "type" VARCHAR(255),
    "vendor" BIGINT,
    "description" VARCHAR(255),
    "memos" VARCHAR(255),
    "active" BIGINT,
    "first_check" BIGINT DEFAULT 1,

    CONSTRAINT "device_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vendor" (
    "id" BIGSERIAL NOT NULL,
    "name" VARCHAR(50),
    "tmp1" VARCHAR(255),

    CONSTRAINT "vendor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "interface_list" (
    "pkid" BIGSERIAL NOT NULL,
    "index_interface" BIGINT,
    "name" VARCHAR(50),
    "link_device_id" BIGINT,

    CONSTRAINT "interface_list_pkey" PRIMARY KEY ("pkid")
);

-- CreateTable
CREATE TABLE "interface_description" (
    "id" BIGSERIAL NOT NULL,
    "unixtime" BIGINT,
    "index_int" BIGINT NOT NULL,
    "description" VARCHAR(255),
    "link_device_id" BIGINT NOT NULL,

    CONSTRAINT "interface_description_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "interface_speed" (
    "id" BIGSERIAL NOT NULL,
    "unixtime" BIGINT,
    "index_int" BIGINT NOT NULL,
    "speed" BIGINT,
    "link_device_id" BIGINT NOT NULL,

    CONSTRAINT "interface_speed_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "hwethernetspeedset" (
    "id" BIGSERIAL NOT NULL,
    "syntax" VARCHAR(255),

    CONSTRAINT "hwethernetspeedset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mac_list" (
    "id" BIGSERIAL NOT NULL,
    "unixtime" BIGINT,
    "mac_hex" VARCHAR(255),
    "mac_gr" BIGINT,
    "link_device_id" BIGINT,

    CONSTRAINT "mac_list_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "link_mac_int" (
    "id" BIGSERIAL NOT NULL,
    "unixtime" BIGINT,
    "mac-address-gr" BIGINT,
    "interface-index" BIGINT,
    "link_device_id" BIGINT,

    CONSTRAINT "link_mac_int_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "arp_list" (
    "id" BIGSERIAL NOT NULL,
    "unixtime" BIGINT,
    "ip" VARCHAR(255),
    "mac" VARCHAR(255),
    "link_device_id" BIGINT NOT NULL,

    CONSTRAINT "arp_list_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dns_list" (
    "ip" TEXT NOT NULL,
    "dns" TEXT NOT NULL,
    "dnsshort" TEXT,

    CONSTRAINT "dns_list_pkey" PRIMARY KEY ("ip","dns")
);

-- CreateTable
CREATE TABLE "interface_link" (
    "id" BIGSERIAL NOT NULL,
    "source_device_id" BIGINT NOT NULL,
    "source_interface_id" BIGINT NOT NULL,
    "target_device_id" BIGINT NOT NULL,
    "target_interface_id" BIGINT NOT NULL,
    "linkType" VARCHAR(50) NOT NULL DEFAULT 'ethernet',
    "status" VARCHAR(20) NOT NULL DEFAULT 'up',
    "createdAt" BIGINT NOT NULL DEFAULT 0,

    CONSTRAINT "interface_link_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "device_config" (
    "id" BIGSERIAL NOT NULL,
    "device_id" BIGINT NOT NULL,
    "snmpVersion" VARCHAR(10) NOT NULL DEFAULT '2c',
    "snmpCommunity" VARCHAR(255) NOT NULL DEFAULT 'public',
    "snmpPort" INTEGER NOT NULL DEFAULT 161,
    "sshEnabled" BOOLEAN NOT NULL DEFAULT false,
    "sshPort" INTEGER NOT NULL DEFAULT 22,
    "telnetEnabled" BOOLEAN NOT NULL DEFAULT false,
    "telnetPort" INTEGER NOT NULL DEFAULT 23,
    "monitoringEnabled" BOOLEAN NOT NULL DEFAULT true,
    "backupInterval" INTEGER NOT NULL DEFAULT 86400,
    "configBackup" TEXT,
    "lastBackupTime" BIGINT,
    "updatedAt" BIGINT NOT NULL DEFAULT 0,

    CONSTRAINT "device_config_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "topology_node" (
    "id" BIGSERIAL NOT NULL,
    "device_id" BIGINT NOT NULL,
    "x" DOUBLE PRECISION NOT NULL,
    "y" DOUBLE PRECISION NOT NULL,
    "locked" BOOLEAN NOT NULL DEFAULT false,
    "zIndex" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "topology_node_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "topology_connection" (
    "id" BIGSERIAL NOT NULL,
    "source_node_id" BIGINT NOT NULL,
    "target_node_id" BIGINT NOT NULL,
    "interface_link_id" BIGINT,
    "connectionType" VARCHAR(50) NOT NULL DEFAULT 'link',
    "createdAt" BIGINT NOT NULL DEFAULT 0,

    CONSTRAINT "topology_connection_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "interface_link_source_device_id_source_interface_id_target__key" ON "interface_link"("source_device_id", "source_interface_id", "target_device_id", "target_interface_id");

-- CreateIndex
CREATE UNIQUE INDEX "device_config_device_id_key" ON "device_config"("device_id");

-- CreateIndex
CREATE UNIQUE INDEX "topology_node_device_id_key" ON "topology_node"("device_id");

-- CreateIndex
CREATE UNIQUE INDEX "topology_connection_source_node_id_target_node_id_key" ON "topology_connection"("source_node_id", "target_node_id");

-- AddForeignKey
ALTER TABLE "device" ADD CONSTRAINT "device_vendor_fkey" FOREIGN KEY ("vendor") REFERENCES "vendor"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interface_list" ADD CONSTRAINT "interface_list_link_device_id_fkey" FOREIGN KEY ("link_device_id") REFERENCES "device"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interface_description" ADD CONSTRAINT "interface_description_link_device_id_fkey" FOREIGN KEY ("link_device_id") REFERENCES "device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interface_speed" ADD CONSTRAINT "interface_speed_link_device_id_fkey" FOREIGN KEY ("link_device_id") REFERENCES "device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interface_speed" ADD CONSTRAINT "interface_speed_speed_fkey" FOREIGN KEY ("speed") REFERENCES "hwethernetspeedset"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mac_list" ADD CONSTRAINT "mac_list_link_device_id_fkey" FOREIGN KEY ("link_device_id") REFERENCES "device"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "link_mac_int" ADD CONSTRAINT "link_mac_int_link_device_id_fkey" FOREIGN KEY ("link_device_id") REFERENCES "device"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "arp_list" ADD CONSTRAINT "arp_list_link_device_id_fkey" FOREIGN KEY ("link_device_id") REFERENCES "device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interface_link" ADD CONSTRAINT "interface_link_source_device_id_fkey" FOREIGN KEY ("source_device_id") REFERENCES "device"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interface_link" ADD CONSTRAINT "interface_link_target_device_id_fkey" FOREIGN KEY ("target_device_id") REFERENCES "device"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "device_config" ADD CONSTRAINT "device_config_device_id_fkey" FOREIGN KEY ("device_id") REFERENCES "device"("id") ON DELETE CASCADE ON UPDATE CASCADE;
