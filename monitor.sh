#!/bin/bash
# 网站监控脚本

LOG_FILE="/var/log/jhxl-monitor.log"
ALERT_EMAIL="admin@jhxl.cc"

# 记录日志
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" >> $LOG_FILE
}

# 检查服务状态
check_service() {
    SERVICE=$1
    if systemctl is-active --quiet $SERVICE; then
        log "$SERVICE 运行正常"
        return 0
    else
        log "$SERVICE 服务异常"
        systemctl restart $SERVICE
        log "已尝试重启 $SERVICE"
        return 1
    fi
}

# 检查磁盘空间
check_disk() {
    USAGE=$(df / | tail -1 | awk '{print $5}' | sed 's/%//')
    if [ $USAGE -gt 80 ]; then
        log "磁盘使用率过高: $USAGE%"
        return 1
    fi
    log "磁盘使用率正常: $USAGE%"
    return 0
}

# 检查内存使用
check_memory() {
    MEM_USAGE=$(free | grep Mem | awk '{print $3/$2 * 100.0}')
    if (( $(echo "$MEM_USAGE > 85" | bc -l) )); then
        log "内存使用率过高: $(printf "%.1f" $MEM_USAGE)%"
        return 1
    fi
    log "内存使用率正常: $(printf "%.1f" $MEM_USAGE)%"
    return 0
}

# 检查网站可访问性
check_website() {
    RESPONSE=$(curl -k -s -o /dev/null -w "%{http_code}" https://localhost -H "Host: jhxl.cc" --max-time 10)
    if [ "$RESPONSE" = "200" ]; then
        log "网站访问正常: HTTP $RESPONSE"
        return 0
    else
        log "网站访问异常: HTTP $RESPONSE"
        return 1
    fi
}

# 主监控逻辑
log "开始网站监控检查..."

# 检查各项服务
check_service nginx
check_service php8.3-fpm

# 检查系统资源
check_disk
check_memory

# 检查网站
check_website

log "监控检查完成"
