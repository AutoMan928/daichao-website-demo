#!/bin/bash
# 网站备份脚本

BACKUP_DIR="/var/backups/jhxl"
DATE=$(date +%Y%m%d_%H%M%S)

# 创建备份目录
mkdir -p $BACKUP_DIR

echo "开始备份 jhxl.cc 网站..."

# 1. 备份网站文件
echo "备份网站文件..."
tar -czf $BACKUP_DIR/website_$DATE.tar.gz -C /var/www/html .

# 2. 备份Nginx配置
echo "备份Nginx配置..."
tar -czf $BACKUP_DIR/nginx_$DATE.tar.gz -C /etc/nginx .

# 3. 备份SSL证书
echo "备份SSL证书..."
tar -czf $BACKUP_DIR/ssl_$DATE.tar.gz -C /etc/ssl .

# 4. 备份PM2配置
echo "备份PM2配置..."
pm2 save
cp ~/.pm2/dump.pm2 $BACKUP_DIR/pm2_dump_$DATE.pm2

# 5. 创建备份清单
cat > $BACKUP_DIR/backup_manifest_$DATE.txt << MANIFEST
备份时间: $(date)
备份项目: jhxl.cc 网站
备份内容:
  1. 网站文件: /var/www/html/
  2. Nginx配置: /etc/nginx/
  3. SSL证书: /etc/ssl/
  4. PM2配置: ~/.pm2/dump.pm2

文件清单:
  - website_$DATE.tar.gz
  - nginx_$DATE.tar.gz
  - ssl_$DATE.tar.gz
  - pm2_dump_$DATE.pm2
MANIFEST

echo "备份完成！"
echo "备份文件保存在: $BACKUP_DIR"
echo "备份清单: $BACKUP_DIR/backup_manifest_$DATE.txt"

# 清理7天前的备份
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
find $BACKUP_DIR -name "*.pm2" -mtime +7 -delete
find $BACKUP_DIR -name "*.txt" -mtime +7 -delete

echo "已清理7天前的备份文件"
