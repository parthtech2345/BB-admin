module.exports = {
    apps: [
        {
            name: "BB-admin",
            cwd: "/var/www/rndprojects/BB-admin",
            script: "npm",
            args: "start",
            env: {
                NODE_ENV: "production",
                PORT: 3005,
                HOSTNAME: "127.0.0.1"
            },
            autorestart: true,
            watch: false,
            max_memory_restart: "1G",
            restart_delay: 5000
        }
    ]
};
