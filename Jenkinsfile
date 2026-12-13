pipeline {
    agent any

    environment {
        IMAGE_NAME     = 'jenkins-demo-app'
        CONTAINER_NAME = 'jenkins-demo-app'
        HOST_PORT      = '3001'          // 8080 is used by Jenkins itself
        // Make sure Jenkins can find the docker CLI on macOS
        PATH = "/usr/local/bin:/opt/homebrew/bin:/Applications/Docker.app/Contents/Resources/bin:${env.PATH}"
    }

    triggers {
        // Check the Git repo for new commits every 2 minutes
        pollSCM('H/2 * * * *')
    }

    options {
        timestamps()
        timeout(time: 15, unit: 'MINUTES')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} -t ${IMAGE_NAME}:latest .'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests inside a Node container...'
                sh '''
                    docker run --rm -v "$PWD":/app -w /app node:20-alpine \
                        sh -c "npm ci && npm test"
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying container...'
                sh '''
                    docker rm -f ${CONTAINER_NAME} || true
                    docker run -d --name ${CONTAINER_NAME} -p ${HOST_PORT}:3000 ${IMAGE_NAME}:latest
                    sleep 3
                    curl -f http://localhost:${HOST_PORT}/health
                '''
            }
        }
    }

    post {
        success {
            echo "Pipeline succeeded. App is running at http://localhost:${HOST_PORT}"
        }
        failure {
            echo 'Pipeline failed. Check the stage logs above.'
        }
        always {
            sh 'docker image prune -f || true'
        }
    }
}
