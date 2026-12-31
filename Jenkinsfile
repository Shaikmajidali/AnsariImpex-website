pipeline {
    agent { label 'ec2' }
    triggers { pollSCM('* * * * *') }
    stages {
        stage('Deploy') {
            steps {
                sh 'rsync -av --delete --exclude=.git --exclude=Jenkinsfile ./ /var/www/html/'
            }
        }
    }
}